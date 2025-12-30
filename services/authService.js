const userRepo = require("../repositories/userRepository");
const jwt = require("../utils/jwt");
exports.login = (email, password) => {
  const user = userRepo.findByEmail(email);
  if (!user || user.password !== password) return null;
  return jwt.generateToken({ id: user.id, role: user.role });
};
