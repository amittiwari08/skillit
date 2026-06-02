const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
  },

  password: {
    type: String,
    required: true,
  },

  college: {
    type: String,
  },

  skills: {
    type: String,
  },

  bio: {
    type: String,
  },

  isPaid: {
  type: Boolean,
  default: false,
},

isOnboarded: {
  type: Boolean,
  default: false,
},
});

module.exports = mongoose.model("User", userSchema);