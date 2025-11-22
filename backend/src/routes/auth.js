const express = require('express');
const bcrypt = require('bcryptjs');
const pool = require('../db');
const { signupValidator, loginValidator } = require('../utils/validators');
const validate = require('../utils/validate');
const { generateToken, setAuthCookie } = require('../utils/tokens');

const router = express.Router();

router.post('/signup', signupValidator, validate, async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const userExists = await pool.query('SELECT id FROM users WHERE email=$1', [email]);
    if (userExists.rows.length) {
      return res.status(400).json({ message: 'Email already in use' });
    }

    const hashed = await bcrypt.hash(password, 10);
    const inserted = await pool.query(
      'INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id, name, email, created_at',
      [name, email, hashed]
    );

    const user = inserted.rows[0];
    const token = generateToken(user.id);
    setAuthCookie(res, token);
    res.status(201).json({ user, token });
  } catch (err) {
    next(err);
  }
});

router.post('/login', loginValidator, validate, async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const result = await pool.query('SELECT id, name, email, password_hash FROM users WHERE email=$1', [email]);
    if (!result.rows.length) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const user = result.rows[0];
    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = generateToken(user.id);
    setAuthCookie(res, token);
    res.json({ user: { id: user.id, name: user.name, email: user.email }, token });
  } catch (err) {
    next(err);
  }
});

router.post('/logout', (_req, res) => {
  res.clearCookie('token');
  res.json({ message: 'Logged out' });
});

module.exports = router;
