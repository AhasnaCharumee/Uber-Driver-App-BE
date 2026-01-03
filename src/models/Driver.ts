import mongoose from "mongoose";

const DriverSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  isOnline: { type: Boolean, default: false },
  location: {
    type: { type: String, default: "Point" },
    coordinates: {
      type: [Number],
      default: [0, 0]
    }
  }
});

DriverSchema.index({ location: "2dsphere" });

export default mongoose.model("Driver", DriverSchema);
