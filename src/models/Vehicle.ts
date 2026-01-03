import mongoose, { Schema } from "mongoose";

const VehicleSchema = new Schema({
  userId: { type: String, required: true },
  make: { type: String, required: true },
  model: { type: String, required: true },
  year: { type: String, required: true },
  licensePlate: { type: String, required: true, unique: true },
}, { timestamps: true });

export default mongoose.model("Vehicle", VehicleSchema);
