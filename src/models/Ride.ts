import mongoose from "mongoose";

const RideSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  driverId: { type: String },
  pickup: Object,
  destination: Object,
  status: {
    type: String,
    enum: ["requested", "accepted", "started", "completed"],
    default: "requested"
  },
  fare: Number
}, { timestamps: true });

export default mongoose.model("Ride", RideSchema);
