import express from 'express';
import cors from 'cors';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import { eq } from 'drizzle-orm';
import * as schema from './src/db/schema.js';
import { mockProjects, mockEvents, mockTasks } from './src/data.js';

const sqlite = new Database('sqlite.db');
const db = drizzle(sqlite, { schema });

// Ensure initial data is seeded
try {
  const existingProjects = db.select().from(schema.projects).all();
  if (existingProjects.length === 0) {
    console.log('Seeding database with mock data...');
    db.insert(schema.projects).values(mockProjects).run();
    db.insert(schema.events).values(mockEvents).run();
    db.insert(schema.tasks).values(mockTasks).run();
    console.log('Database seeded.');
  }
} catch (err) {
  console.log('Database tables not found. Run db:push first.');
}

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
