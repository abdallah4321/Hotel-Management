import {  getAllUser, getUserById, createUser ,getUserByname ,deleteUser, signin ,registerUser, updateUser } from '../controllers/UserController.js';
import express from 'express';
import { isAdmin, protect } from '../middlewares/authMiddleware.js';
  const router = express.Router();

/**
 * Auth Routes
 */
router.post('/register', registerUser);   // POST /api/users/register
router.post('/signin', signin);           // POST /api/users/signin


/**
 * User Routes
 */
// Get all users (Admin only)
router.get('/', protect, isAdmin, getAllUser);

// Get one user by ID (Admin only)
router.get('/:id', protect, isAdmin, getUserById);

// Get user by name (Admin only)
router.get('/name/:name', protect, isAdmin, getUserByname);

// Create a new user (Admin only)
router.post('/', protect, isAdmin, createUser);

// Update user (Admin only)
router.put('/:id', protect, isAdmin, updateUser);

// Delete user (Admin only)
router.delete('/:id', protect, isAdmin, deleteUser);

export default router;