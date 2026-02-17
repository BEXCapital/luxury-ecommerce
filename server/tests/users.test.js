import { describe, it, expect, beforeEach } from 'vitest';
import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import bcrypt from 'bcryptjs';
// Import database module to trigger table creation and seeding
import '../src/data/database.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, '../src/data/database.sqlite');

describe('User Schema', () => {
  let db;

  beforeEach(() => {
    db = new Database(dbPath);
  });

  it('should create database file', () => {
    expect(fs.existsSync(dbPath)).toBe(true);
  });

  it('should have users table with correct columns', () => {
    const tableInfo = db.prepare("PRAGMA table_info(users)").all();
    const columns = tableInfo.map(col => col.name);
    
    expect(columns).toContain('id');
    expect(columns).toContain('email');
    expect(columns).toContain('password');
    expect(columns).toContain('firstName');
    expect(columns).toContain('lastName');
    expect(columns).toContain('role');
    expect(columns).toContain('createdAt');
  });

  it('should seed admin user', () => {
    const admin = db.prepare('SELECT * FROM users WHERE email = ?').get('admin@truereligion.com');
    
    expect(admin).toBeDefined();
    expect(admin.email).toBe('admin@truereligion.com');
    expect(admin.firstName).toBe('Admin');
    expect(admin.lastName).toBe('User');
    expect(admin.role).toBe('admin');
    expect(admin.password).not.toBe('admin123'); // Password should be hashed
  });

  it('should seed customer user', () => {
    const customer = db.prepare('SELECT * FROM users WHERE email = ?').get('customer@example.com');
    
    expect(customer).toBeDefined();
    expect(customer.email).toBe('customer@example.com');
    expect(customer.firstName).toBe('John');
    expect(customer.lastName).toBe('Customer');
    expect(customer.role).toBe('customer');
    expect(customer.password).not.toBe('customer123'); // Password should be hashed
  });

  it('should hash passwords using bcrypt', () => {
    const admin = db.prepare('SELECT * FROM users WHERE email = ?').get('admin@truereligion.com');
    const customer = db.prepare('SELECT * FROM users WHERE email = ?').get('customer@example.com');
    
    // Verify bcrypt can validate the hashed passwords
    const isAdminPasswordValid = bcrypt.compareSync('admin123', admin.password);
    const isCustomerPasswordValid = bcrypt.compareSync('customer123', customer.password);
    
    expect(isAdminPasswordValid).toBe(true);
    expect(isCustomerPasswordValid).toBe(true);
  });

  it('should default role to customer', () => {
    // Create a new user without specifying role
    const insertUser = db.prepare(`
      INSERT INTO users (email, password, firstName, lastName)
      VALUES (?, ?, ?, ?)
    `);
    insertUser.run('test@example.com', bcrypt.hashSync('test123', 10), 'Test', 'User');
    
    const testUser = db.prepare('SELECT * FROM users WHERE email = ?').get('test@example.com');
    expect(testUser.role).toBe('customer');
  });

  it('should enforce unique email', () => {
    const insertUser = db.prepare(`
      INSERT INTO users (email, password, firstName, lastName)
      VALUES (?, ?, ?, ?)
    `);
    
    // First insert should succeed
    expect(() => {
      insertUser.run('unique@example.com', bcrypt.hashSync('test123', 10), 'Unique', 'User');
    }).not.toThrow();
    
    // Second insert with same email should fail
    expect(() => {
      insertUser.run('unique@example.com', bcrypt.hashSync('test456', 10), 'Another', 'User');
    }).toThrow();
  });

  it('should query user by email', () => {
    const admin = db.prepare('SELECT id, email, firstName, lastName, role FROM users WHERE email = ?').get('admin@truereligion.com');
    
    expect(admin).toBeDefined();
    expect(admin.email).toBe('admin@truereligion.com');
    expect(admin.role).toBe('admin');
  });
});
