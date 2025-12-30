const jwt = require("../utils/jwt");
module.exports = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1]; // Bearer e2malllshjjg..jjj
  if (!token) return res.status(401).json({ message: "No token" });
  try {
    req.user = jwt.verifyToken(token);
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
};
