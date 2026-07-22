const express = require("express");
const cookieParser = require("cookie-parser");

const session = require("express-session");
const passport = require("passport");

const indexRoutes = require("./routes/indexRoutes");
const usersRoutes = require("./routes/usersRoutes");
const articlesRoutes = require("./routes/articlesRoutes");
const authRoutes = require("./routes/authRoutes");
const themeRoutes = require("./routes/themeRoutes");
const passportAuthRoutes = require("./routes/passportAuthRoutes");

const mongoRoutes = require("./routes/mongoRoutes");

const { configurePassport } = require("./config/passport");
const { ensureAuthenticated } = require("./middlewares/protectedMiddleware");
const { getProtected } = require("./controllers/passportAuthController");

require("dotenv").config();
const connectDatabase = require("./config/database");

const {
  notFoundHandler,
  errorHandler,
} = require("./middlewares/errorMiddleware");

const app = express();
const PORT = 3000;

connectDatabase();

configurePassport(passport);

app.set("views", "./views");
app.set("view engine", "pug");

app.use(express.static("public"));
app.use(cookieParser());

app.use(
  session({
    secret: "passport_session_secret_for_homework",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false,
      maxAge: 24 * 60 * 60 * 1000,
    },
  })
);

app.use(passport.initialize());
app.use(passport.session());

app.use(express.text());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/", indexRoutes);
app.use("/users", usersRoutes);
app.use("/articles", articlesRoutes);
app.use("/auth", authRoutes);
app.use("/theme", themeRoutes);
app.use("/passport-auth", passportAuthRoutes);
app.get("/protected", ensureAuthenticated, getProtected);
app.use("/mongo", mongoRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
