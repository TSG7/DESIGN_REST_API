const express = require("express");
const router = express.Router();

const users = require("../MOCK_DATA.json");

/*
====================================
GET ALL USERS
GET /api/users
====================================
*/
router.get("/", (req, res) => {
  return res.status(200).json(users);
});

/*
====================================
GET USER BY ID
GET /api/users/:id
====================================
*/
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);

  const user = users.find((user) => user.id === id);

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  return res.status(200).json(user);
});

/*
====================================
CREATE NEW USER
POST /api/users
====================================
*/
router.post("/", (req, res) => {
  const body = req.body;

  if (
    !body.first_name ||
    !body.last_name ||
    !body.email
  ) {
    return res.status(400).json({
      message: "All fields are required",
    });
  }

  const newUser = {
    id: users.length + 1,
    first_name: body.first_name,
    last_name: body.last_name,
    email: body.email,
    gender: body.gender || "Not Specified",
    job_title: body.job_title || "Unknown",
  };

  users.push(newUser);

  return res.status(201).json({
    message: "User created successfully",
    user: newUser,
  });
});

/*
====================================
UPDATE USER
PATCH /api/users/:id
====================================
*/
router.patch("/:id", (req, res) => {
  const id = Number(req.params.id);

  const userIndex = users.findIndex(
    (user) => user.id === id
  );

  if (userIndex === -1) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  users[userIndex] = {
    ...users[userIndex],
    ...req.body,
  };

  return res.status(200).json({
    message: "User updated successfully",
    user: users[userIndex],
  });
});

/*
====================================
DELETE USER
DELETE /api/users/:id
====================================
*/
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);

  const userIndex = users.findIndex(
    (user) => user.id === id
  );

  if (userIndex === -1) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  const deletedUser = users.splice(userIndex, 1);

  return res.status(200).json({
    message: "User deleted successfully",
    user: deletedUser,
  });
});

module.exports = router;
