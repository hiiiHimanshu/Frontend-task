const express = require('express');
const pool = require('../db');
const auth = require('../middleware/auth');
const {
  taskCreateValidator,
  taskUpdateValidator,
  taskIdParamValidator,
  taskListQueryValidator,
} = require('../utils/validators');
const validate = require('../utils/validate');

const router = express.Router();

router.use(auth);

router.get('/', taskListQueryValidator, validate, async (req, res, next) => {
  try {
    const { status, search } = req.query;
    const values = [req.user.id];
    const conditions = ['user_id = $1'];

    if (status) {
      values.push(status);
      conditions.push(`status = $${values.length}`);
    }
    if (search) {
      values.push(`%${search}%`);
      conditions.push(`(title ILIKE $${values.length} OR description ILIKE $${values.length})`);
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const result = await pool.query(
      `SELECT id, title, description, status, created_at, updated_at FROM tasks ${whereClause} ORDER BY created_at DESC`,
      values
    );
    res.json({ tasks: result.rows });
  } catch (err) {
    next(err);
  }
});

router.post('/', taskCreateValidator, validate, async (req, res, next) => {
  try {
    const { title, description, status } = req.body;
    const inserted = await pool.query(
      'INSERT INTO tasks (user_id, title, description, status) VALUES ($1, $2, $3, $4) RETURNING id, title, description, status, created_at, updated_at',
      [req.user.id, title, description || '', status || 'open']
    );
    res.status(201).json({ task: inserted.rows[0] });
  } catch (err) {
    next(err);
  }
});

router.get('/:id', taskIdParamValidator, validate, async (req, res, next) => {
  try {
    const result = await pool.query(
      'SELECT id, title, description, status, created_at, updated_at FROM tasks WHERE id=$1 AND user_id=$2',
      [req.params.id, req.user.id]
    );
    if (!result.rows.length) {
      return res.status(404).json({ message: 'Task not found' });
    }
    res.json({ task: result.rows[0] });
  } catch (err) {
    next(err);
  }
});

router.put('/:id', [...taskIdParamValidator, ...taskUpdateValidator], validate, async (req, res, next) => {
  try {
    const { title, description, status } = req.body;
    const updated = await pool.query(
      'UPDATE tasks SET title = COALESCE($1, title), description = COALESCE($2, description), status = COALESCE($3, status), updated_at = NOW() WHERE id=$4 AND user_id=$5 RETURNING id, title, description, status, created_at, updated_at',
      [title, description, status, req.params.id, req.user.id]
    );

    if (!updated.rows.length) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json({ task: updated.rows[0] });
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', taskIdParamValidator, validate, async (req, res, next) => {
  try {
    const result = await pool.query('DELETE FROM tasks WHERE id=$1 AND user_id=$2 RETURNING id', [
      req.params.id,
      req.user.id,
    ]);
    if (!result.rows.length) {
      return res.status(404).json({ message: 'Task not found' });
    }
    res.json({ message: 'Task deleted' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
