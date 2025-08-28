import { sql, connectDB, poolConnect } from "../config/db.js";
import APIError from "../utils/APIError.js";

export const createRoomModel = async (
  roomName,
  capacity,
  createdBy,
  guestId = null
) => {
  try {
    await connectDB();

    const result = await poolConnect
      .request()
      .input("roomName", sql.NVarChar, roomName)
      .input("capacity", sql.Int, capacity)
      .input("createdBy", sql.Int, createdBy)
      .input("GuestId", sql.Int, guestId).query(`
        INSERT INTO Rooms (roomName, capacity, createdBy, GuestId)
        VALUES (@roomName, @capacity, @createdBy, @GuestId)
      `);

    return result.rowsAffected[0] > 0;
  } catch (err) {
    throw new APIError(`Failed to create room: ${err.message}`, 500);
  }
};

export const getRoomsModel = async () => {
  await connectDB();

  const result = await poolConnect.request().query(`
      SELECT r.id AS RoomId, r.roomName, r.capacity, u.username, u.role
      FROM Rooms r
      JOIN Users u ON r.createdBy = u.id
    `);

  return result.recordset;
};

export const updateRoomModel = async (
  id,
  roomName,
  capacity,
  createdBy,
  GuestId
) => {
  try {
    await connectDB();
    const result = await poolConnect
      .request()
      .input("id", sql.Int, id)
      .input("roomName", sql.NVarChar, roomName || "")
      .input("capacity", sql.Int, capacity || 0)
      .input("createdBy", sql.Int, createdBy)
      .input("GuestId", sql.Int, GuestId)
      .query(
        `UPDATE Rooms SET roomName =@roomName , capacity=@capacity , createdBy=@createdBy ,GuestId=@GuestId   WHERE id = @id`
      );
    return result.rowsAffected[0] > 0;
  } catch (err) {
    throw new APIError(`Failed to Update room: ${err.message}`, 500);
  }
};

export const deleteRoomModel = async (roomId) => {
  await connectDB();

  const result = await poolConnect
    .request()
    .input("roomId", sql.Int, roomId) 
    .query(`DELETE FROM Rooms WHERE id = @roomId`);

  return result.rowsAffected[0] > 0;
};
