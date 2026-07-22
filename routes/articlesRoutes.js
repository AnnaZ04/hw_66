const express = require("express");
const {
  getArticlesRoute,
  postArticlesRoute,
  getArticleByIdRoute,
  putArticleByIdRoute,
  deleteArticleByIdRoute,
} = require("../controllers/articlesController");

const {
  checkArticleAccess,
  validateArticleId,
} = require("../middlewares/articleAccessMiddleware");

const router = express.Router();

router.get("/", getArticlesRoute);
router.post("/", checkArticleAccess, postArticlesRoute);

router.get("/:articleId", validateArticleId, getArticleByIdRoute);
router.put("/:articleId", checkArticleAccess, validateArticleId, putArticleByIdRoute);
router.delete("/:articleId", checkArticleAccess, validateArticleId, deleteArticleByIdRoute);

module.exports = router;