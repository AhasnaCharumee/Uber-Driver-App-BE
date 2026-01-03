
import { Router } from "express";
import User from "../models/User";
import { verifyToken } from "../middlewares/auth.middleware";

const router = Router();

// Check if phone exists
router.post("/check-phone", async (req, res) => {
  const { phone } = req.body;
  const user = await User.findOne({ phone });
  if (user) {
    return res.json({
      exists: true,
      user: {
        name: user.name,
        phone: user.phone,
      },
    });
  }
  res.json({ exists: false });
});

router.post("/login", verifyToken, async (req, res) => {
  try {
    const { uid, email, name } = (req as any).user;
    console.log("📝 Login attempt for:", email, "(uid:", uid, ")");

    let user = await User.findOne({ firebaseUid: uid });

    if (!user) {
      console.log("👤 Creating new user:", email);
      user = await User.create({
        firebaseUid: uid,
        email,
        name: name || email?.split("@")[0] || "User",
        role: "user"
      });
      console.log("✅ User created:", user._id);
    } else {
      console.log("✅ Existing user found:", user._id);
    }

    console.log("📤 Sending success response with user data");
    return res.status(200).json({
      success: true,
      user: {
        id: user._id,
        firebaseUid: user.firebaseUid,
        email: user.email,
        name: user.name,
        role: user.role
      }
    });
  } catch (error: any) {
    console.error("❌ Login error:", error.message);
    return res.status(500).json({ success: false, message: "Login failed", error: error.message });
  }
});

export default router;
