const User = require("../models/User");

/* Bulk Create Users */

exports.bulkCreateUsers = async (req, res) => {
  try {

    const users = req.body;

    if (!Array.isArray(users)) {
      return res.status(400).json({
        message: "Request body must be an array"
      });
    }

    if (users.length > 5000) {
      return res.status(400).json({
        message: "Maximum 5000 users allowed per request"
      });
    }

    const result = await User.insertMany(users, {
      ordered: false
    });

    res.status(201).json({
      message: "Users inserted successfully",
      insertedCount: result.length
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};



/* Bulk Update Users */

exports.bulkUpdateUsers = async (req, res) => {
  try {

    const updates = req.body;

    const operations = updates.map((user) => ({
      updateOne: {
        filter: { email: user.email },
        update: { $set: user }
      }
    }));

    const result = await User.bulkWrite(operations);

    res.json({
      message: "Bulk update completed",
      result
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};



/* Get All Users */

exports.getUsers = async (req, res) => {

  try {

    const users = await User.find();

    res.json(users);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};