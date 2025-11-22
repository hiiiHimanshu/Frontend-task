const express = require('express');
const pool = require('../db');
const auth = require('../middleware/auth');
const { profileUpdateValidator } = require('../utils/validators');
const validate = require('../utils/validate');

const router = express.Router();

router.get('/', auth, async (req, res, next) => {
  try {
    const result = await pool.query('SELECT id, name, email, created_at FROM users WHERE id=$1', [req.user.id]);
    if (!result.rows.length) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json({ user: result.rows[0] });
  } catch (err) {
    next(err);
  }
});

router.put('/', auth, profileUpdateValidator, validate, async (req, res, next) => {
  try {
    const { name } = req.body;
    const updated = await pool.query(
      'UPDATE users SET name = COALESCE($1, name), updated_at = NOW() WHERE id=$2 RETURNING id, name, email, created_at, updated_at',
      [name, req.user.id]
    );
    res.json({ user: updated.rows[0] });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
