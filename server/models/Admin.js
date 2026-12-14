const mongoose = require("mongoose");

const adminSchema = new mongoose.Schema({
  username: { type: String, unique: true },
  password: String
});

module.exports =
  mongoose.models.Admin ||
  mongoose.model("Admin", adminSchema);