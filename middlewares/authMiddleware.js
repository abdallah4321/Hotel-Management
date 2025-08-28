import { verifyToken } from "../utils/jwt.js";
import APIError from "../utils/APIError.js";

export const protect = (req, res, next) => {
  try {
    let token;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      throw new APIError("Not authorized, no token provided", 401);
    }

    const decoded = verifyToken(token);
    req.user = decoded;

    next();
  } catch (err) {
    next(new APIError(`not auth or token failed `, 401));
  }
};

export const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    return next();
  }
  next(new APIError("Access denied: Admins only", 403));
};
