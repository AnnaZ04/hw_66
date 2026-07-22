const express = require("express");
const {
  getUsersRoute,
  postUsersRoute,
  getUserByIdRoute,
  putUserByIdRoute,
  deleteUserByIdRoute,
} = require("../controllers/usersController");

const basicAuth = require("../middlewares/authMiddleware");
const {
  validateUserInput,
  validateUserId,
} = require("../middlewares/validationMiddleware");

const router = express.Router();

router.get("/", getUsersRoute);
router.post("/", basicAuth, validateUserInput, postUsersRoute);

router.get("/:userId", validateUserId, getUserByIdRoute);
router.put("/:userId", basicAuth, validateUserId, validateUserInput, putUserByIdRoute);
router.delete("/:userId", basicAuth, validateUserId, deleteUserByIdRoute);

module.exports = router;