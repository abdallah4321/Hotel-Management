import {
  createRoomModel,
  deleteRoomModel,
  getRoomsModel,
  updateRoomModel,
} from "../models/RoomModel.js";

export const createRoom = async (req, res, next) => {
  try {
    const { roomName, capacity, createdBy } = req.body;
    const room = await createRoomModel(roomName, capacity, createdBy);
    res.status(201).json(room);
  } catch (err) {
    next(err);
  }
};

export const getRooms = async (req, res, next) => {
  try {
    const rooms = await getRoomsModel();
    res.status(200).json(rooms);
  } catch (err) {
    next(err);
  }
};

export const updateRoom = async (req, res, next) => {
  try {
    const { id } = req.params;
    let { roomName, capacity, createdBy, GuestId } = req.body;

    const updated = await updateRoomModel(
      parseInt(id),
      roomName,
      parseInt(capacity),
      parseInt(createdBy),
      parseInt(GuestId)
    );
    res.status(200).json({ message: ` Room is Updated`, updated });
  } catch (err) {
    next(err);
  }
};

export const deleteRoom = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) throw new APIError(`user not found`, 400);

    const rooms = await deleteRoomModel(id);

    if (!rooms) throw new APIError(`user not found`, 404);

    res.status(200).json(rooms);
  } catch (err) {
    next(err);
  }
};
