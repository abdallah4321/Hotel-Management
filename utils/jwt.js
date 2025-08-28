import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const secret = process.env.JWT_SECRET || "supersecretkey";
const expiresIn = process.env.JWT_EXPIRES_IN || "30d";

export const generateToken = (user) =>
  jwt.sign({ id: user.id, username: user.username, role: user.role }, secret, {
    expiresIn,
  });
export const verifyToken = (token) => jwt.verify(token, secret);
