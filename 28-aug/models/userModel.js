import mongoose from "mongoose";

const userSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    phone_no: { type: String },
    address: { type: String },
    gender: {
      type: String,
      enum: ["Male", "Female", "other"],
    },
    company_name: {
      type: String,
    },
    status: {
      type: String,
      enum: ["Intern", "Traniee", "Employe"],
    },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);
export default User;
