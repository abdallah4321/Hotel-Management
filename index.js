import express from "express";
import userRoutes from "./routes/UserRoutes.js";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import { errorhandler, notfound } from "./middlewares/errormiddleware.js";
import roomRoutes from "./routes/RoomRoutes.js";
import { seedDB } from "./seeds/seeds.js";

const app = express();
dotenv.config();
app.use(cors());
app.use(express.json());


app.use("/api/users", userRoutes);
app.use("/api/rooms", roomRoutes);

app.use(notfound);
app.use(errorhandler);

app.get("/", (req, res) => {
  res.send("hello form Hotel management");
});

const port = process.env.SERVER_PORT || 3000;
   
app.listen(port, async() => {
  console.log(`Server running at http://localhost:${port}`);
  await connectDB();
  await seedDB();
});

 