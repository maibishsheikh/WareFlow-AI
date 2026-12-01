import "dotenv/config";
import fs from "fs";
import http from "http";
import path from "path";
import { fileURLToPath } from "url";
import cors from "cors";
import express from "express";
import mongoose from "mongoose";
import { Server } from "socket.io";
import { createApiRouter } from "./routes/api.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const clientDistPath = path.resolve(__dirname, "../../client/dist");
const shouldServeClient = process.env.SERVE_CLIENT !== "false" && fs.existsSync(clientDistPath);

const PORT = process.env.PORT || 5000;
const rawClientUrl = process.env.CLIENT_URL;
const corsOrigin = !rawClientUrl
  ? shouldServeClient
    ? true
    : "http://localhost:5173"
  : rawClientUrl === "*"
    ? true
    : rawClientUrl.split(",").map((origin) => origin.trim());

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: corsOrigin,
    methods: ["GET", "POST", "PATCH"]
  }
});

app.use(cors({ origin: corsOrigin }));
app.use(express.json());
app.use("/api", createApiRouter(io));

if (shouldServeClient) {
  app.use(express.static(clientDistPath));
  app.get("*", (req, res, next) => {
    if (req.path.startsWith("/api") || req.path.startsWith("/socket.io")) {
      return next();
    }
    return res.sendFile(path.join(clientDistPath, "index.html"));
  });
}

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
