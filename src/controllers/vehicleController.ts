import Vehicle from "../models/Vehicle";
import { Request, Response } from "express";

export const addVehicle = async (req: Request, res: Response) => {
  try {
    const { userId, make, model, year, licensePlate } = req.body;

    if (!userId || !make || !model || !year || !licensePlate) {
      return res.status(400).json({
        status: "error",
        message: "All fields are required",
      });
    }

    const existing = await Vehicle.findOne({ licensePlate });
    if (existing) {
      return res.status(409).json({
        status: "exists",
        message: "Vehicle already registered",
        vehicle: existing,
      });
    }

    const vehicle = new Vehicle({
      userId,
      make,
      model,
      year,
      licensePlate,
    });
    await vehicle.save();

    res.status(201).json({
      status: "ok",
      message: "Vehicle added successfully",
      vehicle,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      status: "error",
      message: "Server error",
    });
  }
};
