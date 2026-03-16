const express = require("express");

const router = express.Router();

const {
  bulkCreateUsers,
  bulkUpdateUsers,
  getUsers
} = require("../controllers/userController");

router.post("/bulk-create", bulkCreateUsers);

router.put("/bulk-update", bulkUpdateUsers);

router.get("/users", getUsers);

module.exports = router;