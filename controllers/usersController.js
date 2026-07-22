const users = [
  {
    id: "1",
    name: "Anna",
    email: "anna@example.com",
  },
  {
    id: "2",
    name: "Maria",
    email: "maria@example.com",
  },
  {
    id: "3",
    name: "Oleh",
    email: "oleh@example.com",
  },
];

function getUsersRoute(req, res) {
  res.render("users/users", {
    title: "Users",
    users,
  });
}

function postUsersRoute(req, res) {
  res.send("Post users route");
}

function getUserByIdRoute(req, res) {
  const { userId } = req.params;
  const user = users.find((item) => item.id === userId);

  if (!user) {
    return res.status(404).send(`User with id ${userId} not found`);
  }

  res.render("users/userDetails", {
    title: "User Details",
    user,
  });
}

function putUserByIdRoute(req, res) {
  const { userId } = req.params;

  res.send(`Put user by Id route: ${userId}`);
}

function deleteUserByIdRoute(req, res) {
  const { userId } = req.params;

  res.send(`Delete user by Id route: ${userId}`);
}

module.exports = {
  getUsersRoute,
  postUsersRoute,
  getUserByIdRoute,
  putUserByIdRoute,
  deleteUserByIdRoute,
};