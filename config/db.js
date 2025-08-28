import sql from "mssql";
import dotenv from "dotenv";
dotenv.config();

const config = {
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  server: process.env.SERVER,
  database: process.env.DB_NAME,
  port: parseInt(process.env.DB_PORT || "1433"),
  options: {
    encrypt: false,
    trustServerCertificate: true,
  },
  pool: { max: 10, min: 0, idleTimeoutMillis: 30000 },
};

const poolConnect = new sql.ConnectionPool(config);
export const connectDB = async () => {
  try {
    await poolConnect.connect();
    console.log(
      `MSSQL connected to ${process.env.DB_NAME} on ${process.env.SERVER}`
    );
  } catch (err) {
    console.error("MSSQL Connection Error:", err.message);
    throw new APIError("Database connection failed", 500);
  }
};

export { sql, poolConnect };
