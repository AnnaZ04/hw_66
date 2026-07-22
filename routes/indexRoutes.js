const express = require("express");
const { getRootRoute } = require("../controllers/indexController");
const logRequests = require("../middlewares/loggerMiddleware");

const router = express.Router();

router.get("/", logRequests, getRootRoute);

module.exports = router;