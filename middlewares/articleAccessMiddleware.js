function checkArticleAccess(req, res, next) {
  const accessHeader = req.headers["x-article-access"];

  if (accessHeader !== "allowed") {
    return res.status(403).send("Access denied to articles.");
  }

  next();
}

function validateArticleId(req, res, next) {
  const { articleId } = req.params;

  if (!articleId) {
    return res.status(400).send("Missing articleId parameter");
  }

  next();
}

module.exports = {
  checkArticleAccess,
  validateArticleId,
};