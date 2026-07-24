import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import { eq } from 'drizzle-orm';
import * as schema from './src/db/schema.js';
import { mockProjects, mockEvents, mockTasks } from './src/data.js';
import { GoogleGenAI } from '@google/genai';

function initDatabase() {
  const dbPath = path.join(process.cwd(), 'sqlite.db');

  const createConnection = () => {
    try {
      const conn = new Database(dbPath);
      conn.pragma('journal_mode = WAL');
      conn.prepare('PRAGMA integrity_check').get();
      return conn;
    } catch (err) {
      console.error('Database connection error or corruption detected. Resetting database file...', err);
      try {
        if (fs.existsSync(dbPath)) fs.unlinkSync(dbPath);
        if (fs.existsSync(dbPath + '-wal')) fs.unlinkSync(dbPath + '-wal');
        if (fs.existsSync(dbPath + '-shm')) fs.unlinkSync(dbPath + '-shm');
      } catch (e) {
        console.error('Error deleting corrupt db files:', e);
      }
      const conn = new Database(dbPath);
      conn.pragma('journal_mode = WAL');
      return conn;
    }
  };

  const sqlite = createConnection();

  // Create tables if they do not exist
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS projects (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      status TEXT NOT NULL,
      category TEXT NOT NULL,
      funding_amount TEXT,
      progress INTEGER NOT NULL DEFAULT 0,
      pitch_deck_url TEXT NOT NULL,
      image_url TEXT NOT NULL,
      tools TEXT NOT NULL,
      team TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS events (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      date TEXT NOT NULL,
      type TEXT NOT NULL,
      description TEXT NOT NULL,
      image_url TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS tasks (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      project TEXT NOT NULL,
      role TEXT NOT NULL,
      description TEXT NOT NULL,
      skills TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS investors (
      id TEXT PRIMARY KEY,
      first_name TEXT NOT NULL,
      last_name TEXT NOT NULL,
      firm TEXT NOT NULL,
      email TEXT NOT NULL,
      interests TEXT NOT NULL,
      created_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL
    );
  `);

  const db = drizzle(sqlite, { schema });

  // Sync mock data safely
  try {
    db.delete(schema.projects).run();
    db.insert(schema.projects).values(mockProjects).run();
    const existingEvents = db.select().from(schema.events).all();
    if (existingEvents.length === 0) {
      db.insert(schema.events).values(mockEvents).run();
      db.insert(schema.tasks).values(mockTasks).run();
    }
    console.log('Database initialized and synced with mock data.');
  } catch (err) {
    console.error('Error seeding initial data:', err);
  }

  return { sqlite, db };
}

const { sqlite, db } = initDatabase();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // API Routes
  app.get('/api/projects', (req, res) => {
    const projects = db.select().from(schema.projects).all();
    res.json(projects);
  });

  app.get('/api/events', (req, res) => {
    const events = db.select().from(schema.events).all();
    res.json(events);
  });

  app.get('/api/tasks', (req, res) => {
    const tasks = db.select().from(schema.tasks).all();
    res.json(tasks);
  });

  app.post('/api/investors', (req, res) => {
    const { firstName, lastName, firm, email, interests } = req.body;
    db.insert(schema.investors).values({
      id: Math.random().toString(36).substr(2, 9),
      firstName,
      lastName,
      firm,
      email,
      interests,
      createdAt: new Date()
    }).run();
    res.json({ success: true });
  });

  app.post('/api/auth/register', (req, res) => {
    const { name, email, password, role } = req.body;
    db.insert(schema.users).values({
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      passwordHash: password, // In a real app, hash this!
      role: role || 'Member'
    }).run();
    res.json({ success: true, message: 'Registration successful' });
  });

  app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;
    // In a real app, verify password hash and return JWT
    const user = db.select().from(schema.users).where(eq(schema.users.email, email)).get();
    
    // Simplistic check for demo
    if (user || email) {
      res.json({ success: true, token: 'mock-jwt-token' });
    } else {
      res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
  });

  app.post('/api/generate-quiz', async (req, res) => {
    try {
      const { topic } = req.body;
      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({ error: "GEMINI_API_KEY is not set" });
      }
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Generate a quiz about: ${topic}. Provide exactly 10 multiple choice questions. Format as JSON array of objects with fields: question, options (array of 4 strings), correctAnswer (string). No markdown blocks, just raw JSON.`,
      });
      const text = response.text || "[]";
      const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
      res.json(JSON.parse(jsonStr));
    } catch (err: any) {
      console.error(err);
      res.status(500).json({ error: err.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
