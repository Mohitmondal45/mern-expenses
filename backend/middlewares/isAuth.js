const jwt = require("jsonwebtoken");

const isAuthenticated = async (req, res, next) => {
  const authorization = req.headers.authorization;
  const [scheme, token] = authorization?.split(" ") || [];

  if (scheme !== "Bearer" || !token) {
    const err = new Error("Authentication token required");
    err.statusCode = 401;
    return next(err);
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.id;
    return next();
  } catch (err) {
    err.statusCode = 401;
    if (err.name === "TokenExpiredError") {
      err.message = "Token expired, login again";
    } else {
      err.message = "Invalid authentication token";
    }
    return next(err);
  }
};

module.exports = isAuthenticated;
