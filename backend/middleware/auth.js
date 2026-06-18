const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  try {

    console.log("Headers:", req.headers);

    const authHeader = req.headers.authorization;

    console.log("Auth Header:", authHeader);

    if (!authHeader) {
      return res.status(401).json({
        message: "No Token"
      });
    }

    const token = authHeader.split(" ")[1];

    console.log("Token:", token);

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    console.log("Decoded:", decoded);

    req.user = decoded;

    next();

  } catch (err) {

    console.log("JWT ERROR:", err.message);

    return res.status(401).json({
      message: "Invalid Token"
    });
  }
};