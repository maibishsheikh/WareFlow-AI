import "dotenv/config";
import http from "http";
import cors from "cors";
import express from "express";
import mongoose from "mongoose";
import { Server } from "socket.io";
import { createApiRouter } from "./routes/api.js";

const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: CLIENT_URL,
    methods: ["GET", "POST", "PATCH"]
  }
});

app.use(cors({ origin: CLIENT_URL }));
app.use(express.json());
app.use("/api", createApiRouter(io));

io.on("connection", (socket) => {
  socket.emit("wareflow:hello", {
    message: "Connected to WareFlow real-time operations stream.",
    connectedAt: new Date().toISOString()
  });
});

async function connectDatabase() {
  if (!process.env.MONGO_URI) {
    console.log("MongoDB not configured. Using in-memory demo store.");
    return;
  }

  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected. Demo memory store remains active for seeded MVP flows.");
  } catch (error) {
    console.log(`MongoDB unavailable. Continuing with in-memory store. ${error.message}`);
  }
}

await connectDatabase();

server.listen(PORT, () => {
  console.log(`WareFlow API running on http://localhost:${PORT}`);
});
