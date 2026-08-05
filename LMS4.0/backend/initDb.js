// initDb.js
// This file creates database tables automatically when backend starts.
// It also creates one default admin user and default leave types.

import connectDB from './db.js';
import bcrypt from 'bcryptjs';

async function initDb() {
  const db = await connectDB();

  // users table stores both employee and admin users.
  // role decides what a logged-in user can access.
  await db.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL,
      role ENUM('admin', 'employee') NOT NULL DEFAULT 'employee',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // leave_types stores options like Sick Leave, Casual Leave, etc.
  await db.query(`
    CREATE TABLE IF NOT EXISTS leave_types (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL UNIQUE,
      description TEXT
    );
  `);

  // leave_balances stores remaining leave days for each employee and leave type.
  await db.query(`
    CREATE TABLE IF NOT EXISTS leave_balances (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id INT NOT NULL,
      leave_type_id INT NOT NULL,
      balance INT NOT NULL DEFAULT 0,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (leave_type_id) REFERENCES leave_types(id) ON DELETE CASCADE,
      UNIQUE KEY unique_user_leave (user_id, leave_type_id)
    );
  `);

  // leave_requests stores all leave applications.
  // Employee creates request as pending, admin approves/rejects it.
  await db.query(`
    CREATE TABLE IF NOT EXISTS leave_requests (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id INT NOT NULL,
      leave_type_id INT NOT NULL,
      start_date DATE NOT NULL,
      end_date DATE NOT NULL,
      reason TEXT,
      status ENUM('pending', 'approved', 'rejected', 'cancelled') NOT NULL DEFAULT 'pending',
      admin_remarks TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (leave_type_id) REFERENCES leave_types(id) ON DELETE CASCADE
    );
  `);

  // Create default admin only if no admin exists.
  // Login: admin@lms.com / admin123
  const [admins] = await db.query('SELECT * FROM users WHERE role = ?', ['admin']);
  if (admins.length === 0) {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await db.query('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      ['Admin', 'admin@lms.com', hashedPassword, 'admin']);
    console.log('Default admin created: admin@lms.com / admin123');
  }

  // Create default leave types only if table is empty.
  const [types] = await db.query('SELECT * FROM leave_types');
  if (types.length === 0) {
    await db.query("INSERT INTO leave_types (name, description) VALUES ('Sick Leave', 'Leave for medical reasons')");
    await db.query("INSERT INTO leave_types (name, description) VALUES ('Casual Leave', 'Leave for personal reasons')");
    await db.query("INSERT INTO leave_types (name, description) VALUES ('Paid Leave', 'Annual paid leave')");
    await db.query("INSERT INTO leave_types (name, description) VALUES ('Emergency Leave', 'Leave for emergencies')");
    console.log('Default leave types created.');
  }

  console.log('Database tables initialized.');
}

export default initDb;
