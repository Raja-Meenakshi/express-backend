const { users } = require("../models/userModel");

exports.findByEmail = (email) => users.find(u => u.email === email);
