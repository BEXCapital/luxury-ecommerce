import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, 'database.sqlite');

// Create database connection
const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

// Create users table
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    firstName TEXT NOT NULL,
    lastName TEXT NOT NULL,
    role TEXT DEFAULT 'customer',
    createdAt TEXT DEFAULT CURRENT_TIMESTAMP
  )
`);

// Create categories table
db.exec(`
  CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE
  )
`);

// Create products table
db.exec(`
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    price REAL NOT NULL,
    category INTEGER,
    imageUrl TEXT,
    sizes TEXT DEFAULT '[]',
    inventory TEXT DEFAULT '{}',
    createdAt TEXT DEFAULT CURRENT_TIMESTAMP,
    updatedAt TEXT DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category) REFERENCES categories(id)
  )
`);

// Seed categories data
const seedCategories = [
  { name: 'Skinny', slug: 'skinny' },
  { name: 'Straight', slug: 'straight' },
  { name: 'Bootcut', slug: 'bootcut' },
  { name: 'Wide Leg', slug: 'wide-leg' }
];

// Check if categories already exist
const existingCategories = db.prepare('SELECT COUNT(*) as count FROM categories').get();
if (existingCategories.count === 0) {
  const insertCategory = db.prepare('INSERT INTO categories (name, slug) VALUES (?, ?)');
  for (const cat of seedCategories) {
    insertCategory.run(cat.name, cat.slug);
  }
}

// Seed products data
const seedProducts = [
  {
    name: 'Super Skinny Jeans',
    description: 'Our signature Super Skinny fit with ultimate stretch for a sleek, form-fitting look. Features a mid-rise waist and ankle-grazing length.',
    price: 128.00,
    category: 1, // Skinny
    imageUrl: '/images/products/super-skinny.jpg',
    sizes: JSON.stringify(['24', '25', '26', '27', '28', '29', '30', '31', '32']),
    inventory: JSON.stringify({ '24': 15, '25': 20, '26': 25, '27': 30, '28': 25, '29': 20, '30': 15, '31': 10, '32': 5 })
  },
  {
    name: 'High Rise Skinny',
    description: 'High rise waist with ourskinniest fit through the hip and thigh. Features premium denim with maximum stretch.',
    price: 148.00,
    category: 1, // Skinny
    imageUrl: '/images/products/high-rise-skinny.jpg',
    sizes: JSON.stringify(['24', '25', '26', '27', '28', '29', '30', '31', '32']),
    inventory: JSON.stringify({ '24': 12, '25': 18, '26': 22, '27': 28, '28': 22, '29': 18, '30': 12, '31': 8, '32': 4 })
  },
  {
    name: 'Classic Straight',
    description: 'A timeless straight leg fit that sits at the waist with room through the thigh and leg. Crafted from premium non-stretch denim.',
    price: 118.00,
    category: 2, // Straight
    imageUrl: '/images/products/classic-straight.jpg',
    sizes: JSON.stringify(['28', '29', '30', '31', '32', '33', '34', '36']),
    inventory: JSON.stringify({ '28': 20, '29': 25, '30': 30, '31': 30, '32': 25, '33': 20, '34': 15, '36': 10 })
  },
  {
    name: 'Athletic Straight',
    description: 'Designed for guys with a more athletic build. Straight leg with extra room in the thigh and seat.',
    price: 128.00,
    category: 2, // Straight
    imageUrl: '/images/products/athletic-straight.jpg',
    sizes: JSON.stringify(['28', '29', '30', '31', '32', '33', '34', '36', '38']),
    inventory: JSON.stringify({ '28': 18, '29': 22, '30': 28, '31': 28, '32': 22, '33': 18, '34': 14, '36': 10, '38': 6 })
  },
  {
    name: 'Bootcut Jeans',
    description: 'The iconic bootcut silhouette features a slight flare below the knee to accommodate boots. Medium rise with a fitted thigh.',
    price: 138.00,
    category: 3, // Bootcut
    imageUrl: '/images/products/bootcut.jpg',
    sizes: JSON.stringify(['28', '29', '30', '31', '32', '33', '34', '36']),
    inventory: JSON.stringify({ '28': 15, '29': 20, '30': 25, '31': 25, '32': 20, '33': 15, '34': 10, '36': 8 })
  },
  {
    name: 'Modern Bootcut',
    description: 'A contemporary take on the classic bootcut with a subtler flare and stretch denim for all-day comfort.',
    price: 128.00,
    category: 3, // Bootcut
    imageUrl: '/images/products/modern-bootcut.jpg',
    sizes: JSON.stringify(['28', '29', '30', '31', '32', '33', '34', '36']),
    inventory: JSON.stringify({ '28': 18, '29': 22, '30': 28, '31': 28, '32': 22, '33': 18, '34': 12, '36': 8 })
  },
  {
    name: 'Wide Leg Crop',
    description: 'A relaxed wide leg silhouette that hits at the ankle. Features a high rise waist and pleated front for vintage-inspired style.',
    price: 158.00,
    category: 4, // Wide Leg
    imageUrl: '/images/products/wide-leg-crop.jpg',
    sizes: JSON.stringify(['24', '25', '26', '27', '28', '29', '30', '31', '32']),
    inventory: JSON.stringify({ '24': 10, '25': 15, '26': 20, '27': 20, '28': 15, '29': 12, '30': 10, '31': 8, '32': 5 })
  },
  {
    name: 'Full Length Wide Leg',
    description: 'Our most relaxed wide leg fit, featuring a full-length inseam and ultra-high rise. Made from premium Japanese denim.',
    price: 178.00,
    category: 4, // Wide Leg
    imageUrl: '/images/products/wide-leg-full.jpg',
    sizes: JSON.stringify(['24', '25', '26', '27', '28', '29', '30', '31', '32']),
    inventory: JSON.stringify({ '24': 8, '25': 12, '26': 16, '27': 18, '28': 14, '29': 10, '30': 8, '31': 6, '32': 4 })
  }
];

// Check if products already exist
const existingProducts = db.prepare('SELECT COUNT(*) as count FROM products').get();
if (existingProducts.count === 0) {
  const insertProduct = db.prepare(`
    INSERT INTO products (name, description, price, category, imageUrl, sizes, inventory)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  for (const prod of seedProducts) {
    insertProduct.run(
      prod.name,
      prod.description,
      prod.price,
      prod.category,
      prod.imageUrl,
      prod.sizes,
      prod.inventory
    );
  }
}

// Seed users data
const seedUsers = [
  {
    email: 'admin@truereligion.com',
    password: bcrypt.hashSync('admin123', 10),
    firstName: 'Admin',
    lastName: 'User',
    role: 'admin'
  },
  {
    email: 'customer@example.com',
    password: bcrypt.hashSync('customer123', 10),
    firstName: 'John',
    lastName: 'Customer',
    role: 'customer'
  }
];

// Check if users already exist
const existingUsers = db.prepare('SELECT COUNT(*) as count FROM users').get();
if (existingUsers.count === 0) {
  const insertUser = db.prepare(`
    INSERT INTO users (email, password, firstName, lastName, role)
    VALUES (?, ?, ?, ?, ?)
  `);
  for (const user of seedUsers) {
    insertUser.run(
      user.email,
      user.password,
      user.firstName,
      user.lastName,
      user.role
    );
  }
}

export default db;
export { dbPath };
