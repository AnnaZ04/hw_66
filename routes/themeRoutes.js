const express = require("express");
const { saveTheme, getTheme } = require("../controllers/themeController");

const router = express.Router();

router.get("/", getTheme);
router.post("/", saveTheme);

module.exports = router;