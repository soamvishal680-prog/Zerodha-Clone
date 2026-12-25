const jwt = require("jsonwebtoken");
const JWT_SECRET = "zerodha_secret_key_123";

const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "Token नहीं मिला" });

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(403).json({ message: "गलत या पुराना Token" });
  }
};

module.exports = { verifyToken };