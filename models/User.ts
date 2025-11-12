import mongoose, { Schema, models } from "mongoose";

export interface IUser {
  _id: string;
  name?: string;
  email: string;
  emailVerified?: Date;
  image?: string;
  customerId?: string;
  priceId?: string;
  hasAccess: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      trim: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      required: true,
      unique: true,
    },
    emailVerified: {
      type: Date,
    },
    image: {
      type: String,
    },
    customerId: {
      type: String,
      unique: true,
      sparse: true,
    },
    priceId: {
      type: String,
    },
    hasAccess: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export default models.User || mongoose.model<IUser>("User", UserSchema);
