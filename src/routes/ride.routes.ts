import { Router } from "express";
import Ride from "../models/Ride";
import { verifyToken } from "../middlewares/auth.middleware";

const router = Router();

// Create Ride
router.post("/request", verifyToken, async (req, res) => {
  const { pickup, destination, fare } = req.body;
  const userUid = (req as any).user.uid;

  const ride = await Ride.create({
    userId: userUid,
    pickup,
    destination,
    fare,
    status: "requested"
  });

  res.json(ride);
});

// Accept Ride
router.post("/accept/:rideId", verifyToken, async (req, res) => {
  const { rideId } = req.params;
  const driverUid = (req as any).user.uid;

  const ride = await Ride.findByIdAndUpdate(
    rideId,
    { driverId: driverUid, status: "accepted" },
    { new: true }
  );

  res.json(ride);
});

// Complete Ride
router.post("/complete/:rideId", verifyToken, async (req, res) => {
  const ride = await Ride.findByIdAndUpdate(
    req.params.rideId,
    { status: "completed" },
    { new: true }
  );

  res.json(ride);
});

// Get Ride Details
router.get("/:rideId", async (req, res) => {
  const { rideId } = req.params;
  const ride = await Ride.findById(rideId);
  if (!ride) {
    return res.status(404).json({ message: "Ride not found" });
  }
  res.json(ride);
});

export default router;
