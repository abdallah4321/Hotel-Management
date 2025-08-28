import { sql, connectDB, poolConnect } from "../config/db.js";
import { generateToken } from "../utils/jwt.js";
import APIError from "../utils/APIError.js";
import bcrypt from "bcrypt";

export const createUser = async (username, passwordHash, role = "user") => {
  try {
    await connectDB();

    const passwordHashed = await bcrypt.hash(passwordHash, 10);

    const result = await poolConnect
      .request()

      .input("username", sql.NVarChar, username)

      .input("passwordHash", sql.NVarChar, passwordHashed)

      .input("role", sql.NVarChar, role)

      .query(
        `INSERT INTO Users (username, passwordHash, role) VALUES (@username, @passwordHash, @role)`
      );

    return result.rowsAffected[0] > 0;
  } catch (err) {
    throw new APIError(`Failed to create user: ${err.message}`, 500);
  }
};

export const getUserByUsername = async (username) => {
  await connectDB();
  const result = await poolConnect
    .request()

    .input("username", sql.NVarChar, username)

    .query("SELECT id, username, role FROM Users WHERE username = @username");

  return result.recordset[0];
};

export const getUserById = async (id) => {
  await connectDB();

  const result = await poolConnect
    .request()

    .input("id", sql.Int, id)

    .query("SELECT id, username, role FROM Users WHERE id = @id");

  return result.recordset[0];
};

export const getAllUsers = async () => {
  try {
    await connectDB();

    const result = await poolConnect
      .request()

      .query("SELECT id ,username , role FROM Users");

    return result.recordset;
  } catch (err) {
    throw new APIError(`failed to return data ${err.message}`, 500);
  }
};

export const updateUser = async (id, username, passwordHash) => {
  try {
    await connectDB();
    const result = await poolConnect
      .request()
      .input("userId", sql.Int, id)
      .input("username", sql.NVarChar, username)
      .input("passwordHash", sql.NVarChar, passwordHash)
      .query(
        `UPDATE Users SET username =@username , passwordHash=@passwordHash  WHERE id = @userId`
      );

    return result.rowsAffected[0] > 0;
  } catch (err) {
    throw new APIError(`Failed to Update user: ${err.message}`, 500);
  }
};

export const deleteUserModel = async (userId) => {
  await connectDB();

  const result = await poolConnect
    .request()
    .input("userId", sql.Int, userId)
    .query(`DELETE FROM Users WHERE id = @userId`);

  return result.rowsAffected[0] > 0;
};

export const signin = async (username, password) => {
  try {
    await connectDB();
    const result = await poolConnect
      .request()
      .input("username", sql.NVarChar, username)
      .query(
        "SELECT id, username, passwordHash, role FROM Users WHERE username = @username"
      );

    const user = result.recordset[0];

    if (!user) throw new APIError("user not found ", 404);

    const isMatch = await bcrypt.compare(password, user.passwordHash);

    if (!isMatch) throw new APIError("password not match ", 404);

    const token = generateToken(user);

    return { id: user.id, username: user.username, role: user.role, token };
  } catch (err) {
    throw new APIError(`Failed to login: ${err.message}`, 500);
  }
};
