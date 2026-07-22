function notFoundHandler(req, res, next) {
  res.status(404).send("Route not found");
}

function errorHandler(err, req, res, next) {
  console.error(err);

  res.status(500).send("Internal server error");
}

module.exports = {
  notFoundHandler,
  errorHandler,
};