import mongoose from "mongoose";

const deviceInfoSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    token: { type: String, required: true },
    device_type: { type: String },
    device_name: { type: String },
    model_name: { type: String },
    uuid: { type: String, required: true },
    os_version: { type: String },
    ip: { type: String },
  },
  { timestamps: true }
);

const DeviceInfo = mongoose.model("DeviceInfo", deviceInfoSchema);
export default DeviceInfo;
