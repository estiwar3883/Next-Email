import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const UserSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    password: {
      type: String,
      required: true,
      select: false,
    },
  },
  {
    timestamps: true,
  },
);

export type User = InferSchemaType<typeof UserSchema>;

const UserModel =
  (mongoose.models.User as Model<User> | undefined) ??
  mongoose.model<User>("User", UserSchema);

export default UserModel;
