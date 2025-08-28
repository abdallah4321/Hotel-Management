import express from 'express';
import { createRoom, getRooms , deleteRoom, updateRoom } from '../controllers/RoomController.js';
import { isAdmin, protect } from '../middlewares/authMiddleware.js';

export const router = express.Router();
 
/**
 * Room Routes
 */
// Get all rooms
router.get('/', protect, isAdmin, getRooms);        

// Create a new room
router.post('/', protect, isAdmin, createRoom);

// Update room
router.put('/:id', protect, isAdmin, updateRoom);

// Delete room
router.delete('/:id', protect, isAdmin, deleteRoom);


export default router;