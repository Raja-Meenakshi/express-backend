const service = require("../services/authService");
exports.login = (req, res) => {
  const token = service.login(req.body.email, req.body.password);
  if (!token) return res.status(401).json({ message: "Invalid login" });
  res.json({ token });
};
