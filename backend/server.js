import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./db.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// GET /api/rooms - Fetch all rooms or search with filters
app.get("/api/rooms", async (req, res) => {
  try {
    const { capacity, ac, wash } = req.query;

    let query = "SELECT * FROM rooms WHERE 1=1";
    const params = [];

    if (capacity) {
      query += " AND capacity >= ?";
      params.push(parseInt(capacity, 10));
    }

    if (ac !== undefined) {
      query += " AND hasAC = ?";
      params.push(ac === "true" ? 1 : 0);
    }

    if (wash !== undefined) {
      query += " AND hasAttachedWashroom = ?";
      params.push(wash === "true" ? 1 : 0);
    }

    const connection = await pool.getConnection();
    const [rows] = await connection.execute(query, params);
    connection.release();

    res.json(rows);
  } catch (error) {
    console.error("Error fetching rooms:", error);
    res.status(500).json({ error: "Failed to fetch rooms" });
  }
});

// POST /api/rooms - Add a new room
app.post("/api/rooms", async (req, res) => {
  try {
    const { roomNo, capacity, hasAC, hasAttachedWashroom } = req.body;

    // Validation
    if (!roomNo || !capacity) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const connection = await pool.getConnection();

    // Check if room number already exists
    const [existing] = await connection.execute(
      "SELECT id FROM rooms WHERE roomNo = ?",
      [roomNo],
    );

    if (existing.length > 0) {
      connection.release();
      return res
        .status(400)
        .json({ error: "Room number already exists", code: "DUPLICATE" });
    }

    // Insert new room
    const [result] = await connection.execute(
      "INSERT INTO rooms (roomNo, capacity, hasAC, hasAttachedWashroom) VALUES (?, ?, ?, ?)",
      [
        roomNo,
        parseInt(capacity, 10),
        hasAC ? 1 : 0,
        hasAttachedWashroom ? 1 : 0,
      ],
    );

    // Fetch the inserted room
    const [newRoom] = await connection.execute(
      "SELECT * FROM rooms WHERE id = ?",
      [result.insertId],
    );

    connection.release();

    res.status(201).json({
      id: newRoom[0].id,
      roomNo: newRoom[0].roomNo,
      capacity: newRoom[0].capacity,
      hasAC: Boolean(newRoom[0].hasAC),
      hasAttachedWashroom: Boolean(newRoom[0].hasAttachedWashroom),
    });
  } catch (error) {
    console.error("Error adding room:", error);
    res.status(500).json({ error: "Failed to add room" });
  }
});

// GET /api/rooms/:id - Get a specific room
app.get("/api/rooms/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();

    const [rows] = await connection.execute(
      "SELECT * FROM rooms WHERE id = ?",
      [parseInt(id, 10)],
    );

    connection.release();

    if (rows.length === 0) {
      return res.status(404).json({ error: "Room not found" });
    }

    const room = rows[0];
    res.json({
      id: room.id,
      roomNo: room.roomNo,
      capacity: room.capacity,
      hasAC: Boolean(room.hasAC),
      hasAttachedWashroom: Boolean(room.hasAttachedWashroom),
    });
  } catch (error) {
    console.error("Error fetching room:", error);
    res.status(500).json({ error: "Failed to fetch room" });
  }
});

// PUT /api/rooms/:id - Update a room
app.put("/api/rooms/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { roomNo, capacity, hasAC, hasAttachedWashroom } = req.body;

    const connection = await pool.getConnection();

    // Check if room exists
    const [existing] = await connection.execute(
      "SELECT * FROM rooms WHERE id = ?",
      [parseInt(id, 10)],
    );

    if (existing.length === 0) {
      connection.release();
      return res.status(404).json({ error: "Room not found" });
    }

    // Check for duplicate room number
    if (roomNo) {
      const [duplicate] = await connection.execute(
        "SELECT id FROM rooms WHERE roomNo = ? AND id != ?",
        [roomNo, parseInt(id, 10)],
      );

      if (duplicate.length > 0) {
        connection.release();
        return res
          .status(400)
          .json({ error: "Room number already exists", code: "DUPLICATE" });
      }
    }

    // Update room
    const updates = [];
    const values = [];

    if (roomNo) {
      updates.push("roomNo = ?");
      values.push(roomNo);
    }
    if (capacity !== undefined) {
      updates.push("capacity = ?");
      values.push(parseInt(capacity, 10));
    }
    if (hasAC !== undefined) {
      updates.push("hasAC = ?");
      values.push(hasAC ? 1 : 0);
    }
    if (hasAttachedWashroom !== undefined) {
      updates.push("hasAttachedWashroom = ?");
      values.push(hasAttachedWashroom ? 1 : 0);
    }

    if (updates.length > 0) {
      values.push(parseInt(id, 10));
      await connection.execute(
        `UPDATE rooms SET ${updates.join(", ")} WHERE id = ?`,
        values,
      );
    }

    // Fetch updated room
    const [updatedRoom] = await connection.execute(
      "SELECT * FROM rooms WHERE id = ?",
      [parseInt(id, 10)],
    );

    connection.release();

    const room = updatedRoom[0];
    res.json({
      id: room.id,
      roomNo: room.roomNo,
      capacity: room.capacity,
      hasAC: Boolean(room.hasAC),
      hasAttachedWashroom: Boolean(room.hasAttachedWashroom),
    });
  } catch (error) {
    console.error("Error updating room:", error);
    res.status(500).json({ error: "Failed to update room" });
  }
});

// DELETE /api/rooms/:id - Delete a room
app.delete("/api/rooms/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();

    // Check if room exists
    const [existing] = await connection.execute(
      "SELECT * FROM rooms WHERE id = ?",
      [parseInt(id, 10)],
    );

    if (existing.length === 0) {
      connection.release();
      return res.status(404).json({ error: "Room not found" });
    }

    const deletedRoom = existing[0];

    // Delete room
    await connection.execute("DELETE FROM rooms WHERE id = ?", [
      parseInt(id, 10),
    ]);

    connection.release();

    res.json({
      message: "Room deleted",
      room: {
        id: deletedRoom.id,
        roomNo: deletedRoom.roomNo,
        capacity: deletedRoom.capacity,
        hasAC: Boolean(deletedRoom.hasAC),
        hasAttachedWashroom: Boolean(deletedRoom.hasAttachedWashroom),
      },
    });
  } catch (error) {
    console.error("Error deleting room:", error);
    res.status(500).json({ error: "Failed to delete room" });
  }
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "Backend is running!",
    timestamp: new Date().toISOString(),
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
  console.log(`📝 API Base: http://localhost:${PORT}/api`);
  console.log(`💾 Connected to MySQL database`);
});
