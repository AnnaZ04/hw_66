const LocalStrategy = require("passport-local").Strategy;

const users = [];

function configurePassport(passport) {
  passport.use(
    new LocalStrategy(
      {
        usernameField: "email",
        passwordField: "password",
      },
      (email, password, done) => {
        const user = users.find(
          (item) => item.email === email && item.password === password
        );

        if (!user) {
          return done(null, false, { message: "Invalid email or password." });
        }

        return done(null, user);
      }
    )
  );

  passport.serializeUser((user, done) => {
    done(null, user.id);
  });

  passport.deserializeUser((id, done) => {
    const user = users.find((item) => item.id === id);

    done(null, user || false);
  });
}

function addUser(email, password) {
  const existingUser = users.find((user) => user.email === email);

  if (existingUser) {
    return null;
  }

  const user = {
    id: users.length + 1,
    email,
    password,
  };

  users.push(user);

  return user;
}

module.exports = {
  configurePassport,
  addUser,
};