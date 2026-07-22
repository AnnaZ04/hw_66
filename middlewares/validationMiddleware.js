function validateUserInput(req, res, next) {
  if (req.method !== "POST" && req.method !== "PUT") {
    return next();
  }

  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).send("Missing required fields: username and password");
  }

  next();
}

function validateUserId(req, res, next) {
  const { userId } = req.params;

  if (!userId) {
    return res.status(400).send("Missing userId parameter");
  }

  next();
}

module.exports = {
  validateUserInput,
  validateUserId,
};