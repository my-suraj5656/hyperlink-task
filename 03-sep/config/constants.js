import dotenv from "dotenv";
dotenv.config();

const GLOBALS = {
  KEY: process.env.KEY,
  IV: process.env.IV,
};
export default GLOBALS;
