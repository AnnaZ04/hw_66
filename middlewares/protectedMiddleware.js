function ensureAuthenticated(req, res, next) {
  if (req.isAuthenticated && req.isAuthenticated()) {
    return next();
  }

  res.status(401).send("Access denied. Please log in.");
}

module.exports = {
  ensureAuthenticated,
};