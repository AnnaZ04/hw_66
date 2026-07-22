const articles = [
  {
    id: "1",
    title: "First Article",
    description: "This is the first article rendered with EJS.",
  },
  {
    id: "2",
    title: "Second Article",
    description: "This is the second article rendered with EJS.",
  },
  {
    id: "3",
    title: "Third Article",
    description: "This is the third article rendered with EJS.",
  },
];

function getArticlesRoute(req, res) {
  res.render("articles/articles.ejs", {
    pageTitle: "Articles",
    articles,
  });
}

function postArticlesRoute(req, res) {
  res.send("Post articles route");
}

function getArticleByIdRoute(req, res) {
  const { articleId } = req.params;
  const article = articles.find((item) => item.id === articleId);

  if (!article) {
    return res.status(404).send(`Article with id ${articleId} not found`);
  }

  res.render("articles/articleDetails.ejs", {
    pageTitle: "Article Details",
    article,
  });
}

function putArticleByIdRoute(req, res) {
  const { articleId } = req.params;

  res.send(`Put article by Id route: ${articleId}`);
}

function deleteArticleByIdRoute(req, res) {
  const { articleId } = req.params;

  res.send(`Delete article by Id route: ${articleId}`);
}

module.exports = {
  getArticlesRoute,
  postArticlesRoute,
  getArticleByIdRoute,
  putArticleByIdRoute,
  deleteArticleByIdRoute,
};