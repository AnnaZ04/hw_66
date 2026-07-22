const jwt = require("jsonwebtoken");

const JWT_SECRET = "secret_key_for_homework";

function verifyToken(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).send("Access denied. No token provided.");
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;

    next();
  } catch (error) {
    res.status(401).send("Invalid token.");
  }
}

module.exports = {
  verifyToken,
  JWT_SECRET,
};