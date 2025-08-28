import { connectDB ,poolConnect } from "../config/db.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import APIError from "../utils/APIError.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function seedDB() {
 try {
    await connectDB();
 
    const sqlPath = path.join(__dirname, "init.sql");  
    const sql = fs.readFileSync(sqlPath, "utf8");
    await poolConnect.request().batch(sql);
    console.log("Database seeded successfully");
  } catch (err) {
    throw new APIError(`Failed to seed DB: ${err.message}`);
  }
 
    


}