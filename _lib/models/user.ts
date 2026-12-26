import mongoose, { Schema, type Model } from "mongoose";
import type { UserRecord } from "@/types/user";

const userSchema = new Schema<UserRecord>(
  {
    fullName: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      select: false,
    },
  },
  { timestamps: true },
);

const UserModel: Model<UserRecord> =
  (mongoose.models.User as Model<UserRecord>) ||
  mongoose.model<UserRecord>("User", userSchema);

export default UserModel;
