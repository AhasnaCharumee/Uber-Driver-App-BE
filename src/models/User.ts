import mongoose, { Document, Schema } from "mongoose";

export interface IUser extends Document {
  firebaseUid?: string;
  name?: string;
  email?: string;
  role?: "user" | "driver";
  phone?: string;
}

const UserSchema = new Schema<IUser>({
  firebaseUid: { type: String },
  name: { type: String },
  email: { type: String },
  role: { type: String, enum: ["user", "driver"], default: "user" },
  phone: { type: String }
});

export default mongoose.model<IUser>("User", UserSchema);
