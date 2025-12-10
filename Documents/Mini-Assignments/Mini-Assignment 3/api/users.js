const express = require('express');
const router = express.Router();
const db = require('../config/db');
const bcrypt = require('bcrypt');

// Create user (should only be used by Admin Panel ideally)
router.post('/', async (req, res) => {
  const { name, email, password, isAdmin } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, Email, and Password are required.' });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    await db.execute(
      'INSERT INTO users (name, email, password, isAdmin) VALUES (?, ?, ?, ?)',
      [name, email, hashedPassword, isAdmin || false]
    );
    res.status(201).json({ message: 'User created successfully.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to create user.' });
  }
});

// Get a single user by ID (for Profile Page)
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const [user] = await db.execute('SELECT id, name, email, isAdmin, created_at FROM users WHERE id = ?', [id]);
    if (user.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch user.' });
  }
});


// Get all users
router.get('/', async (req, res) => {
  try {
    const [users] = await db.execute('SELECT id, name, email, isAdmin, created_at FROM users');
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch users.' });
  }
});

// Update a user (with optional password update)
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { name, email, password, isAdmin } = req.body;

  try {
    if (password) {
      // If password is provided, update everything including hashed password
      const hashedPassword = await bcrypt.hash(password, 10);
      await db.execute(
        'UPDATE users SET name = ?, email = ?, password = ?, isAdmin = ? WHERE id = ?',
        [name, email, hashedPassword, isAdmin, id]
      );
    } else {
      // If no password provided, update without changing password
      await db.execute(
        'UPDATE users SET name = ?, email = ?, isAdmin = ? WHERE id = ?',
        [name, email, isAdmin, id]
      );
    }
    res.json({ message: 'User updated successfully.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to update user.' });
  }
});

// Delete a user
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await db.execute('DELETE FROM users WHERE id = ?', [id]);
    res.json({ message: 'User deleted successfully.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to delete user.' });
  }
});

module.exports = router;


