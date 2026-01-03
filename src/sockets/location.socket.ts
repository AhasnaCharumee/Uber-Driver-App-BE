import { io } from "../index";

io.on("connection", socket => {
  console.log("🟢 Client connected:", socket.id, "from:", socket.handshake.address);

  socket.on("rideRequested", ride => {
    socket.broadcast.emit("rideRequested", ride);
  });

  socket.on("rideAccepted", ride => {
    socket.broadcast.emit("rideAccepted", ride);
  });

  socket.on("rideCompleted", ride => {
    socket.broadcast.emit("rideCompleted", ride);
  });

  socket.on("driverLocation", data => {
    // Broadcast driver location with driverId and coordinates
    // Expected data: { driverId, lat, lng }
    console.log("Driver location received:", data);
    socket.broadcast.emit("driverLocationUpdate", {
      driverId: data.driverId,
      lat: data.lat,
      lng: data.lng
    });
  });

  socket.on("driver-status", data => {
    // Handle driver online/offline status
    // Expected data: { driverId, isOnline }
    console.log("Driver status:", data);
    socket.broadcast.emit("driverStatusUpdate", {
      driverId: data.driverId,
      isOnline: data.isOnline
    });
  });

  socket.on("disconnect", () => {
    console.log("Disconnected:", socket.id);
  });
});
