import { Request, Response, NextFunction } from "express";
import admin from "../config/firebase";

export const verifyToken = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.log("🔐 Auth middleware - checking token...");
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    console.log("❌ No token provided");
    return res.status(401).json({ message: "No token" });
  }

  try {
    const decoded = await admin.auth().verifyIdToken(token);
    console.log("✅ Token verified for user:", decoded.uid, decoded.email);
    (req as any).user = decoded;
    next();
  } catch (error: any) {
    console.error("❌ Token verification failed:", error.code, error.message);
    res.status(401).json({ message: "Invalid token", error: error.message });
  }
};
