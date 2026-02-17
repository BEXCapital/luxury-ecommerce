import { describe, it, expect, beforeEach } from 'vitest';
import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
// Import database module to trigger table creation and seeding
import '../src/data/database.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, '../src/data/database.sqlite');

describe('Database Schema', () => {
  let db;

  beforeEach(() => {
    db = new Database(dbPath);
  });

  it('should create database file', () => {
    expect(fs.existsSync(dbPath)).toBe(true);
  });

  it('should have categories table with correct columns', () => {
    const tableInfo = db.prepare("PRAGMA table_info(categories)").all();
    const columns = tableInfo.map(col => col.name);
    
    expect(columns).toContain('id');
    expect(columns).toContain('name');
    expect(columns).toContain('slug');
  });

  it('should have products table with correct columns', () => {
    const tableInfo = db.prepare("PRAGMA table_info(products)").all();
    const columns = tableInfo.map(col => col.name);
    
    expect(columns).toContain('id');
    expect(columns).toContain('name');
    expect(columns).toContain('description');
    expect(columns).toContain('price');
    expect(columns).toContain('category');
    expect(columns).toContain('imageUrl');
    expect(columns).toContain('sizes');
    expect(columns).toContain('inventory');
    expect(columns).toContain('createdAt');
    expect(columns).toContain('updatedAt');
  });

  it('should seed categories with denim categories', () => {
    const categories = db.prepare('SELECT * FROM categories').all();
    
    expect(categories.length).toBeGreaterThanOrEqual(4);
    
    const slugs = categories.map(c => c.slug);
    expect(slugs).toContain('skinny');
    expect(slugs).toContain('straight');
    expect(slugs).toContain('bootcut');
    expect(slugs).toContain('wide-leg');
  });

  it('should seed at least 8 products', () => {
    const products = db.prepare('SELECT * FROM products').all();
    expect(products.length).toBeGreaterThanOrEqual(8);
  });

  it('should have products with valid JSON sizes', () => {
    const products = db.prepare('SELECT * FROM products').all();
    
    products.forEach(product => {
      expect(() => JSON.parse(product.sizes)).not.toThrow();
      expect(() => JSON.parse(product.inventory)).not.toThrow();
    });
  });

  it('should have products linked to valid categories', () => {
    const products = db.prepare(`
      SELECT p.*, c.name as categoryName 
      FROM products p 
      JOIN categories c ON p.category = c.id
    `).all();
    
    expect(products.length).toBeGreaterThan(0);
    products.forEach(product => {
      expect(product.categoryName).toBeDefined();
    });
  });

  it('should have correct product prices', () => {
    const products = db.prepare('SELECT price FROM products').all();
    
    products.forEach(product => {
      expect(typeof product.price).toBe('number');
      expect(product.price).toBeGreaterThan(0);
    });
  });
});
