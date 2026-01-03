import { Router } from "express";
import Driver from "../models/Driver";
import { verifyToken } from "../middlewares/auth.middleware";

const router = Router();

// Update driver online/offline status and location
router.post("/status", verifyToken, async (req, res) => {
  const { isOnline, location } = req.body;
  const uid = (req as any).user.uid;
  const coords = location?.lng !== undefined && location?.lat !== undefined
    ? [Number(location.lng), Number(location.lat)]
    : undefined;

  const driver = await Driver.findOneAndUpdate(
    { userId: uid },
    {
      userId: uid,
      isOnline,
      ...(coords ? { location: { type: "Point", coordinates: coords } } : {})
    },
    { upsert: true, new: true }
  );

  res.json(driver);
});

// Get nearby drivers within 3km
router.get("/nearby", async (req, res) => {
  const { lat, lng } = req.query;

  if (lat === undefined || lng === undefined) {
    return res.status(400).json({ message: "lat and lng are required" });
  }

  const drivers = await Driver.find({
    isOnline: true,
    location: {
      $near: {
        $geometry: {
          type: "Point",
          coordinates: [Number(lng), Number(lat)]
        },
        $maxDistance: 3000
      }
    }
  });

  res.json(drivers);
});

export default router;
