import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const config = {
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
};

async function setupDatabase() {
  try {
    // Connect without database first
    const connection = await mysql.createConnection(config);

    // Create database if not exists
    const dbName = process.env.DB_NAME || "hostel_db";
    await connection.execute(`CREATE DATABASE IF NOT EXISTS ${dbName}`);
    console.log(`✅ Database '${dbName}' created or already exists`);

    // Connect to the database
    const dbConnection = await mysql.createConnection({
      ...config,
      database: dbName,
    });

    // Create rooms table
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS rooms (
        id INT AUTO_INCREMENT PRIMARY KEY,
        roomNo VARCHAR(50) NOT NULL UNIQUE,
        capacity INT NOT NULL,
        hasAC BOOLEAN NOT NULL DEFAULT FALSE,
        hasAttachedWashroom BOOLEAN NOT NULL DEFAULT FALSE,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `;

    await dbConnection.execute(createTableQuery);
    console.log("✅ Table 'rooms' created or already exists");

    // Insert sample data
    const sampleRooms = [
      ["A101", 2, true, true],
      ["A102", 3, false, false],
      ["B201", 2, true, false],
      ["B202", 4, true, true],
      ["C301", 1, false, true],
    ];

    for (const room of sampleRooms) {
      try {
        await dbConnection.execute(
          "INSERT INTO rooms (roomNo, capacity, hasAC, hasAttachedWashroom) VALUES (?, ?, ?, ?)",
          room,
        );
      } catch (err) {
        // Room might already exist, skip
      }
    }

    console.log("✅ Sample data inserted");
    console.log("🎉 Database setup completed successfully!");

    await dbConnection.end();
    await connection.end();
  } catch (error) {
    console.error("❌ Database setup failed:", error.message);
    process.exit(1);
  }
}

setupDatabase();
