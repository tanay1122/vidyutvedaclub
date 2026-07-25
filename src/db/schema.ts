import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

export const projects = sqliteTable('projects', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description').notNull(),
  status: text('status').notNull(),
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
  imageUrl: text('image_url').notNull(),
  location: text('location'),
  capacity: integer('capacity').default(100)
});

export const tasks = sqliteTable('tasks', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  project: text('project').notNull(),
  role: text('role').notNull(),
  description: text('description').notNull(),
  skills: text('skills', { mode: 'json' }).$type<string[]>().notNull()
});

export const officeBearers = sqliteTable('office_bearers', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  role: text('role').notNull(),
  department: text('department').notNull(),
  year: text('year').notNull(),
  imageUrl: text('image_url').notNull(),
  linkedinUrl: text('linkedin_url'),
  githubUrl: text('github_url'),
  email: text('email')
});

export const members = sqliteTable('members', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  role: text('role').notNull(),
  department: text('department').notNull(),
  year: text('year').notNull(),
  domain: text('domain').notNull(),
  avatarUrl: text('avatar_url').notNull(),
  achievements: text('achievements', { mode: 'json' }).$type<string[]>()
});

export const gallery = sqliteTable('gallery', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  category: text('category').notNull(),
  imageUrl: text('image_url').notNull(),
  date: text('date').notNull(),
  description: text('description').notNull()
});

export const eventRegistrations = sqliteTable('event_registrations', {
  id: text('id').primaryKey(),
  eventId: text('event_id').notNull(),
  eventTitle: text('event_title'),
  studentName: text('student_name').notNull(),
  studentEmail: text('student_email').notNull(),
  prn: text('prn').notNull(),
  department: text('department').notNull(),
  year: text('year').notNull(),
  attended: integer('attended', { mode: 'boolean' }).notNull().default(false),
  certificateIssued: integer('certificate_issued', { mode: 'boolean' }).notNull().default(false),
  registeredAt: text('registered_at').notNull()
});

export const contactMessages = sqliteTable('contact_messages', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull(),
  subject: text('subject').notNull(),
  message: text('message').notNull(),
  createdAt: text('created_at').notNull()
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
