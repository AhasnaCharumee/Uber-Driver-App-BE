import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db";
import authRoutes from "./routes/auth.routes";
import rideRoutes from "./routes/ride.routes";
import driverRoutes from "./routes/driver.routes";
import vehicleRoutes from "./routes/vehicleRoutes";

dotenv.config();

const app = express();
const server = http.createServer(app);

export const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
  transports: ["polling", "websocket"], // Allow polling handshake, then upgrade to websocket
});

// Wire up socket listeners before server starts
import "./sockets/location.socket";

connectDB();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/rides", rideRoutes);
app.use("/api/drivers", driverRoutes);
app.use("/api", vehicleRoutes);

app.get("/", (_, res) => {
  res.send("Uber Backend Running 🚀");
});

app.get("/api/health", (_, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

server.listen(5000, "0.0.0.0", () => {
  console.log("Server running on port 5000");
});
