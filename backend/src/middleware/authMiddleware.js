const jwt = require("jsonwebtoken");

// ✅ Protect route (check login)
const protect = (req, res, next) => {
  try {
    let token;

    // 🔹 Get token from header
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    // ❌ No token
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Not authorized, no token provided",
      });
    }

    // 🔥 TEMP admin shortcut (for testing)
    if (token === "admin-token") {
      req.user = {
        id: "admin",
        role: "admin",
      };
      return next();
    }

    // ✅ Verify JWT
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "your_secret_key"
    );

    // Attach user to request
    req.user = decoded;

    next();

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Not authorized, invalid token",
    });
  }
};

// ✅ Admin middleware
const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    return next();
  }

  return res.status(403).json({
    success: false,
    message: "Access denied. Admin only.",
  });
};

module.exports = { protect, isAdmin };