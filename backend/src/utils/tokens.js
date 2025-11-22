const jwt = require('jsonwebtoken');
const { jwtSecret, isProd } = require('../config');

function generateToken(userId) {
  return jwt.sign({ userId }, jwtSecret, { expiresIn: '7d' });
}

function setAuthCookie(res, token) {
  res.cookie('token', token, {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'none' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}

module.exports = {
  generateToken,
  setAuthCookie,
};
