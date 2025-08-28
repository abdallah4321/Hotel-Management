import * as UserModel from "../models/UserModel.js";
import APIError from "../utils/APIError.js";
import bcrypt from "bcryptjs";

export const registerUser = async (req, res, next) => {
  try {
    const { username, passwordHash } = req.body;
    if (!username || !passwordHash)
      throw new APIError(`user and password are required`, 400);

    const success = await UserModel.createUser(username, passwordHash);

    if (!success) throw new APIError(`User creation failed`, 500);

    res.status(201).json({ message: "User create successfully" });
  } catch (err) {
    next(err);
  }
};

export const createUser = async (req, res, next) => {
  try {
    const { username, passwordHash, role } = req.body;
    if (!username || !passwordHash || !role)
      throw new APIError(`user and password are required`, 400);

    const success = await UserModel.createUser(username, passwordHash, role);

    if (!success) throw new APIError(`User creation failed`, 500);

    res.status(201).json({ message: "User create successfully" });
  } catch (err) {
    next(err);
  }
};

export const signin = async (req, res, next) => {
  try {
    const { username, passwordHash } = req.body;
    if (!username || !passwordHash)
      throw new APIError(`username and passwordHash are required`, 400);

    const userdata = await UserModel.signin(username, passwordHash);

    res.status(200).json({ status: "success", data: userdata });
    next();
  } catch (err) {
    next(new APIError(`failed in signin ${err.message}`, 400));
  }
};

export const getAllUser = async (req, res, next) => {
  try {
    const users = await UserModel.getAllUsers();
    res.json(users);
  } catch (err) {
    next(err);
  }
};

export const getUserByname = async (req, res, next) => {
  try {
    const { name } = req.params;
    if (!name) throw new APIError(`user not found`, 400);
    const user = await UserModel.getUserByUsername(name);
    if (!user) throw new APIError(`user not found`, 404);
    res.status(200).json(user);
  } catch (err) {
    next(err);
  }
};

export const getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) throw new APIError(`user not found`, 400);

    const user = await UserModel.getUserById(id);

    if (!user) throw new APIError(`user not found`, 404);

    res.status(200).json(user);
  } catch (err) {
    next(err);
  }
};

export const updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    let { username, passwordHash } = req.body;

    if (!id) throw new APIError(`invalid user id`, 400);

    if (passwordHash) {
      passwordHash = await bcrypt.hash(passwordHash, 10);
    }

    const updated = await UserModel.updateUser(id, username, passwordHash);
    if (!updated) throw new APIError(`User not found or not updated`, 400);

    res.status(200).json({ message: "User updated successfully", updated });
  } catch (err) {
    next(err);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!id) throw new APIError(`invalid user id`, 400);

    const user = await UserModel.deleteUserModel(id);

    res.status(200).json("user is deleted");
  } catch (err) {
    next(err);
  }
};
