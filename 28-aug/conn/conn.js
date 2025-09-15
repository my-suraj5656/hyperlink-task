import mongoose from "mongoose";

const conn = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_url);
    console.log("Database connected successfully");
  } catch (error) {
    console.log(error);
  }
};

export default conn;
