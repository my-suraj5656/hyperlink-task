import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    login_type: { type: String, enum: ["N", "F", "G", "A"], required: true },
    social_id: { type: String },
    first_name: { type: String, required: true },
    last_name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    country_code: String,
    phone: String,
    dob: Date,
    gender: String,
    latitude: String,
    longitude: String,
    profile_image: String,
    last_login: Date,
    login_status: { type: Boolean, default: false },
    status: { type: Boolean, default: true },
    ip: String,
    app_version: String,
    is_deleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);
export default User;
