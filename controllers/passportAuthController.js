const { addUser } = require("../config/passport");

function register(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).send("Email and password are required.");
  }

  const user = addUser(email, password);

  if (!user) {
    return res.status(400).send("User already exists.");
  }

  res.status(201).send("User registered successfully with Passport.");
}

function loginSuccess(req, res) {
  res.send(`Login successful. Hello, ${req.user.email}`);
}

function logout(req, res, next) {
  req.logout((error) => {
    if (error) {
      return next(error);
    }

    res.send("Logged out successfully.");
  });
}

function getProtected(req, res) {
  res.send(`Protected route. You are logged in as ${req.user.email}`);
}

module.exports = {
  register,
  loginSuccess,
  logout,
  getProtected,
};