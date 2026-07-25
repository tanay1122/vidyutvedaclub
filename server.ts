import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv';
dotenv.config();
import { createServer as createViteServer } from 'vite';
import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import { eq } from 'drizzle-orm';
import * as schema from './src/db/schema.js';
import { 
  mockProjects, 
  mockEvents, 
  mockTasks, 
  mockOfficeBearers, 
  mockMembers, 
  mockGallery, 
  mockRegistrations 
} from './src/data.js';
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
      image_url TEXT NOT NULL,
      location TEXT,
      capacity INTEGER DEFAULT 100
    );

    CREATE TABLE IF NOT EXISTS tasks (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      project TEXT NOT NULL,
      role TEXT NOT NULL,
      description TEXT NOT NULL,
      skills TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS office_bearers (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      role TEXT NOT NULL,
      department TEXT NOT NULL,
      year TEXT NOT NULL,
      image_url TEXT NOT NULL,
      linkedin_url TEXT,
      github_url TEXT,
      email TEXT
    );

    CREATE TABLE IF NOT EXISTS members (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      role TEXT NOT NULL,
      department TEXT NOT NULL,
      year TEXT NOT NULL,
      domain TEXT NOT NULL,
      avatar_url TEXT NOT NULL,
      achievements TEXT
    );

    CREATE TABLE IF NOT EXISTS gallery (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      image_url TEXT NOT NULL,
      date TEXT NOT NULL,
      description TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS event_registrations (
      id TEXT PRIMARY KEY,
      event_id TEXT NOT NULL,
      event_title TEXT,
      student_name TEXT NOT NULL,
      student_email TEXT NOT NULL,
      prn TEXT NOT NULL,
      department TEXT NOT NULL,
      year TEXT NOT NULL,
      attended INTEGER NOT NULL DEFAULT 0,
      certificate_issued INTEGER NOT NULL DEFAULT 0,
      registered_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS contact_messages (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at TEXT NOT NULL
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

  // Migrate columns for existing database
  try { sqlite.exec(`ALTER TABLE events ADD COLUMN location TEXT;`); } catch (e) {}
  try { sqlite.exec(`ALTER TABLE events ADD COLUMN capacity INTEGER DEFAULT 100;`); } catch (e) {}

  const db = drizzle(sqlite, { schema });

  // Sync mock data safely into SQLite
  try {
    const obCount = (sqlite.prepare('SELECT COUNT(*) as count FROM office_bearers').get() as any).count;
    if (obCount === 0) {
      const stmt = sqlite.prepare(`INSERT INTO office_bearers (id, name, role, department, year, image_url, linkedin_url, github_url, email) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`);
      for (const b of mockOfficeBearers) {
        stmt.run(b.id, b.name, b.role, b.department, b.year, b.imageUrl, b.linkedinUrl || null, b.githubUrl || null, b.email || null);
      }
    }

    const mCount = (sqlite.prepare('SELECT COUNT(*) as count FROM members').get() as any).count;
    if (mCount === 0) {
      const stmt = sqlite.prepare(`INSERT INTO members (id, name, role, department, year, domain, avatar_url, achievements) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`);
      for (const m of mockMembers) {
        stmt.run(m.id, m.name, m.role, m.department, m.year, m.domain, m.avatarUrl, JSON.stringify(m.achievements || []));
      }
    }

    const gCount = (sqlite.prepare('SELECT COUNT(*) as count FROM gallery').get() as any).count;
    if (gCount === 0) {
      const stmt = sqlite.prepare(`INSERT INTO gallery (id, title, category, image_url, date, description) VALUES (?, ?, ?, ?, ?, ?)`);
      for (const g of mockGallery) {
        stmt.run(g.id, g.title, g.category, g.imageUrl, g.date, g.description);
      }
    }

    const rCount = (sqlite.prepare('SELECT COUNT(*) as count FROM event_registrations').get() as any).count;
    if (rCount === 0) {
      const stmt = sqlite.prepare(`INSERT INTO event_registrations (id, event_id, event_title, student_name, student_email, prn, department, year, attended, certificate_issued, registered_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
      for (const r of mockRegistrations) {
        stmt.run(r.id, r.eventId, r.eventTitle || '', r.studentName, r.studentEmail, r.prn, r.department, r.year, r.attended ? 1 : 0, r.certificateIssued ? 1 : 0, r.registeredAt);
      }
    }

    console.log('Database initialized and seeded with complete mock data.');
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

  // === Projects API ===
  app.get('/api/projects', (req, res) => {
    const projects = db.select().from(schema.projects).all();
    res.json(projects);
  });

  app.post('/api/projects', (req, res) => {
    const project = { id: 'p_' + Date.now(), ...req.body };
    db.insert(schema.projects).values(project).run();
    res.json({ success: true, project });
  });

  app.put('/api/projects/:id', (req, res) => {
    const { id } = req.params;
    db.update(schema.projects).set(req.body).where(eq(schema.projects.id, id)).run();
    res.json({ success: true });
  });

  app.delete('/api/projects/:id', (req, res) => {
    const { id } = req.params;
    db.delete(schema.projects).where(eq(schema.projects.id, id)).run();
    res.json({ success: true });
  });

  // === Events API ===
  app.get('/api/events', (req, res) => {
    const events = db.select().from(schema.events).all();
    res.json(events);
  });

  app.post('/api/events', (req, res) => {
    const event = { id: 'e_' + Date.now(), ...req.body };
    db.insert(schema.events).values(event).run();
    res.json({ success: true, event });
  });

  app.put('/api/events/:id', (req, res) => {
    const { id } = req.params;
    db.update(schema.events).set(req.body).where(eq(schema.events.id, id)).run();
    res.json({ success: true });
  });

  app.delete('/api/events/:id', (req, res) => {
    const { id } = req.params;
    db.delete(schema.events).where(eq(schema.events.id, id)).run();
    res.json({ success: true });
  });

  // === Office Bearers API ===
  app.get('/api/office-bearers', (req, res) => {
    try {
      const ob = sqlite.prepare('SELECT id, name, role, department, year, image_url as imageUrl, linkedin_url as linkedinUrl, github_url as githubUrl, email FROM office_bearers').all();
      res.json(ob.length > 0 ? ob : mockOfficeBearers);
    } catch {
      res.json(mockOfficeBearers);
    }
  });

  app.post('/api/office-bearers', (req, res) => {
    const bearer = { id: 'ob_' + Date.now(), ...req.body };
    try {
      sqlite.prepare('INSERT INTO office_bearers (id, name, role, department, year, image_url, linkedin_url, github_url, email) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)').run(
        bearer.id, bearer.name, bearer.role, bearer.department, bearer.year, bearer.imageUrl, bearer.linkedinUrl || null, bearer.githubUrl || null, bearer.email || null
      );
    } catch (e) {}
    res.json({ success: true, bearer });
  });

  app.put('/api/office-bearers/:id', (req, res) => {
    const { id } = req.params;
    const { name, role, department, year, imageUrl, linkedinUrl, githubUrl, email } = req.body;
    try {
      sqlite.prepare('UPDATE office_bearers SET name = ?, role = ?, department = ?, year = ?, image_url = ?, linkedin_url = ?, github_url = ?, email = ? WHERE id = ?').run(
        name, role, department, year, imageUrl, linkedinUrl || null, githubUrl || null, email || null, id
      );
    } catch (e) {}
    res.json({ success: true });
  });

  app.delete('/api/office-bearers/:id', (req, res) => {
    const { id } = req.params;
    sqlite.prepare('DELETE FROM office_bearers WHERE id = ?').run(id);
    res.json({ success: true });
  });

  // === Members API ===
  app.get('/api/members', (req, res) => {
    try {
      const m = sqlite.prepare('SELECT id, name, role, department, year, domain, avatar_url as avatarUrl, achievements FROM members').all();
      const parsed = m.map((item: any) => ({
        ...item,
        achievements: typeof item.achievements === 'string' ? JSON.parse(item.achievements) : item.achievements
      }));
      res.json(parsed.length > 0 ? parsed : mockMembers);
    } catch {
      res.json(mockMembers);
    }
  });

  app.post('/api/members', (req, res) => {
    const member = { id: 'm_' + Date.now(), ...req.body };
    try {
      sqlite.prepare('INSERT INTO members (id, name, role, department, year, domain, avatar_url, achievements) VALUES (?, ?, ?, ?, ?, ?, ?, ?)').run(
        member.id, member.name, member.role, member.department, member.year, member.domain, member.avatarUrl, JSON.stringify(member.achievements || [])
      );
    } catch (e) {}
    res.json({ success: true, member });
  });

  app.put('/api/members/:id', (req, res) => {
    const { id } = req.params;
    const { name, role, department, year, domain, avatarUrl, achievements } = req.body;
    try {
      sqlite.prepare('UPDATE members SET name = ?, role = ?, department = ?, year = ?, domain = ?, avatar_url = ?, achievements = ? WHERE id = ?').run(
        name, role, department, year, domain, avatarUrl, JSON.stringify(achievements || []), id
      );
    } catch (e) {}
    res.json({ success: true });
  });

  app.delete('/api/members/:id', (req, res) => {
    const { id } = req.params;
    sqlite.prepare('DELETE FROM members WHERE id = ?').run(id);
    res.json({ success: true });
  });

  // === Gallery API ===
  app.get('/api/gallery', (req, res) => {
    try {
      const items = sqlite.prepare('SELECT id, title, category, image_url as imageUrl, date, description FROM gallery').all();
      res.json(items.length > 0 ? items : mockGallery);
    } catch {
      res.json(mockGallery);
    }
  });

  app.post('/api/gallery', (req, res) => {
    const item = { id: 'g_' + Date.now(), ...req.body };
    try {
      sqlite.prepare('INSERT INTO gallery (id, title, category, image_url, date, description) VALUES (?, ?, ?, ?, ?, ?)').run(
        item.id, item.title, item.category, item.imageUrl, item.date, item.description
      );
    } catch (e) {}
    res.json({ success: true, item });
  });

  app.put('/api/gallery/:id', (req, res) => {
    const { id } = req.params;
    const { title, category, imageUrl, date, description } = req.body;
    try {
      sqlite.prepare('UPDATE gallery SET title = ?, category = ?, image_url = ?, date = ?, description = ? WHERE id = ?').run(
        title, category, imageUrl, date, description, id
      );
    } catch (e) {}
    res.json({ success: true });
  });

  app.delete('/api/gallery/:id', (req, res) => {
    const { id } = req.params;
    sqlite.prepare('DELETE FROM gallery WHERE id = ?').run(id);
    res.json({ success: true });
  });

  // === Contact Messages API ===
  app.get('/api/contact', (req, res) => {
    const messages = db.select().from(schema.contactMessages).all();
    res.json(messages);
  });

  app.post('/api/contact', (req, res) => {
    const msg = { id: 'c_' + Date.now(), createdAt: new Date().toLocaleString(), ...req.body };
    db.insert(schema.contactMessages).values(msg).run();
    res.json({ success: true, message: msg });
  });

  app.delete('/api/contact/:id', (req, res) => {
    const { id } = req.params;
    try {
      sqlite.prepare('DELETE FROM contact_messages WHERE id = ?').run(id);
    } catch (e) {}
    res.json({ success: true });
  });

  // === Event Registrations API ===
  app.get('/api/registrations', (req, res) => {
    try {
      const reg = sqlite.prepare('SELECT id, event_id as eventId, event_title as eventTitle, student_name as studentName, student_email as studentEmail, prn, department, year, attended, certificate_issued as certificateIssued, registered_at as registeredAt FROM event_registrations').all();
      const parsed = reg.map((r: any) => ({
        ...r,
        attended: Boolean(r.attended),
        certificateIssued: Boolean(r.certificateIssued)
      }));
      res.json(parsed.length > 0 ? parsed : mockRegistrations);
    } catch {
      res.json(mockRegistrations);
    }
  });

  app.post('/api/registrations', (req, res) => {
    const reg = { 
      id: 'reg_' + Date.now(), 
      registeredAt: new Date().toLocaleString(),
      attended: false,
      certificateIssued: false,
      ...req.body 
    };
    try {
      sqlite.prepare('INSERT INTO event_registrations (id, event_id, event_title, student_name, student_email, prn, department, year, attended, certificate_issued, registered_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').run(
        reg.id, reg.eventId, reg.eventTitle || '', reg.studentName, reg.studentEmail, reg.prn, reg.department, reg.year, 0, 0, reg.registeredAt
      );
    } catch (e) {}
    res.json({ success: true, registration: reg });
  });

  app.put('/api/registrations/:id/attendance', (req, res) => {
    const { id } = req.params;
    const { attended } = req.body;
    try {
      sqlite.prepare('UPDATE event_registrations SET attended = ? WHERE id = ?').run(attended ? 1 : 0, id);
    } catch (e) {}
    res.json({ success: true });
  });

  app.put('/api/registrations/:id/certificate', (req, res) => {
    const { id } = req.params;
    const { certificateIssued } = req.body;
    db.update(schema.eventRegistrations).set({ certificateIssued }).where(eq(schema.eventRegistrations.id, id)).run();
    res.json({ success: true });
  });

  // === Contact Messages API ===
  app.get('/api/contact', (req, res) => {
    const messages = db.select().from(schema.contactMessages).all();
    res.json(messages);
  });

  app.post('/api/contact', (req, res) => {
    const msg = { id: 'c_' + Date.now(), createdAt: new Date().toLocaleString(), ...req.body };
    db.insert(schema.contactMessages).values(msg).run();
    res.json({ success: true, message: msg });
  });

  // === Email Notification Simulation Endpoint ===
  app.post('/api/send-email', (req, res) => {
    const { to, subject, body, type } = req.body;
    console.log(`[Email Service Triggered] Type: ${type} | To: ${to} | Subject: ${subject}`);
    res.json({ success: true, message: `Email notification sent to ${to}` });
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
      passwordHash: password,
      role: role || 'Member'
    }).run();
    res.json({ success: true, message: 'Registration successful' });
  });

  app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;
    const user = db.select().from(schema.users).where(eq(schema.users.email, email)).get();
    if (user || email) {
      res.json({ success: true, token: 'mock-jwt-token', user: user || { name: 'Admin', role: 'Admin', email } });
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
