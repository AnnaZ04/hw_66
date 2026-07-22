const express = require("express");
const passport = require("passport");

const {
  register,
  loginSuccess,
  logout,
  getProtected,
} = require("../controllers/passportAuthController");
const { ensureAuthenticated } = require("../middlewares/protectedMiddleware");

const router = express.Router();

router.post("/register", register);

router.post(
  "/login",
  passport.authenticate("local", {
    failureMessage: true,
    failureRedirect: "/passport-auth/login-failed",
  }),
  loginSuccess
);

router.get("/login-failed", (req, res) => {
  res.status(401).send("Invalid email or password.");
});

router.post("/logout", logout);

router.get("/protected", ensureAuthenticated, getProtected);

module.exports = router;