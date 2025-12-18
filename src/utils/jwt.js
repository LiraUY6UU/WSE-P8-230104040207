const jwt = require("jsonwebtoken");
const {
  jwtAccessSecret,
  jwtRefreshSecret,
  jwtAccessExpires,
  jwtRefreshExpires,
} = require("../config/env");

function signAccessToken(payload) {
  return jwt.sign(payload, jwtAccessSecret, { expiresIn: jwtAccessExpires });
}

function signRefreshToken(payload) {
  return jwt.sign(payload, jwtRefreshSecret, { expiresIn: jwtRefreshExpires });
}

function verifyAccessToken(token) {
  return jwt.verify(token, jwtAccessSecret);
}

function verifyRefreshToken(token) {
  return jwt.verify(token, jwtRefreshSecret);
}

module.exports = {
  signAccessToken,
  signRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
};