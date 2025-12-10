// routes/products.js
const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Get all products
router.get('/', async (req, res) => {
  const { category } = req.query;
  try {
    let sql = 'SELECT * FROM products';
    const params = [];

    if (category) {
      sql += ' WHERE category = ?';
      params.push(category);
    }

    const [rows] = await db.execute(sql, params);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// Add a product
router.post('/', async (req, res) => {
  const { title, description, price, image, category } = req.body;
  try {
    const sql = 'INSERT INTO products (title, description, price, image, category) VALUES (?, ?, ?, ?, ?)';
    await db.execute(sql, [title, description, price, image, category]);
    res.send('Product created!');
  } catch (err) {
    console.error(err);
    res.status(500).send('Failed to create product');
  }
});

// Update a product
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { title, description, price, image, category } = req.body;
  try {
    const sql = 'UPDATE products SET title=?, description=?, price=?, image=?, category=? WHERE id=?';
    await db.execute(sql, [title, description, price, image, category, id]);
    res.send('Product updated!');
  } catch (err) {
    console.error(err);
    res.status(500).send('Failed to update product');
  }
});

// Delete a product
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const sql = 'DELETE FROM products WHERE id=?';
    await db.execute(sql, [id]);
    res.send('Product deleted!');
  } catch (err) {
    console.error(err);
    res.status(500).send('Failed to delete product');
  }
});

module.exports = router;
