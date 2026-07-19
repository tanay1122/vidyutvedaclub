import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

export const projects = sqliteTable('projects', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description').notNull(),
  status: text('status').notNull(), // 'Funded' | 'Active'
  category: text('category').notNull(),
  fundingAmount: text('funding_amount'),
  progress: integer('progress').notNull().default(0),
  pitchDeckUrl: text('pitch_deck_url').notNull(),
  imageUrl: text('image_url').notNull(),
  tools: text('tools', { mode: 'json' }).$type<string[]>().notNull(),
  team: text('team', { mode: 'json' }).$type<string[]>().notNull()
});

export const events = sqliteTable('events', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  date: text('date').notNull(),
  type: text('type').notNull(),
  description: text('description').notNull(),
  imageUrl: text('image_url').notNull()
});

export const tasks = sqliteTable('tasks', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  project: text('project').notNull(),
  role: text('role').notNull(),
  description: text('description').notNull(),
  skills: text('skills', { mode: 'json' }).$type<string[]>().notNull()
});

export const investors = sqliteTable('investors', {
  id: text('id').primaryKey(),
  firstName: text('first_name').notNull(),
  lastName: text('last_name').notNull(),
  firm: text('firm').notNull(),
  email: text('email').notNull(),
  interests: text('interests').notNull(),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull()
});

export const users = sqliteTable('users', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  role: text('role').notNull()
});
