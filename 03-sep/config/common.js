import User from "../database/Models/User/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const common = {
  // Function for unique email
  async checkUniqueEmail(decryptData) {
    try {
      const user = await User.findOne({ email: decryptData.email });
      if (user) {
        return true;
      }
      return false;
    } catch (error) {
      return error;
    }
  },

  // Function for hashpassword
  async hashPassword(password) {
    try {
      const hashpassword = await bcrypt.hash(password, 10);
      return hashpassword;
    } catch (error) {
      return error;
    }
  },

  // Function for compare password
  async comparePassword(password, userpassword) {
    try {
      const comparePassword = await bcrypt.compare(password, userpassword);
      if (comparePassword) {
        return true;
      } else {
        return false;
      }
    } catch (error) {
      return error;
    }
  },

  // Function for create token
  generateToken(payload) {
    try {
      const token = jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: "7d",
      });
      return token;
    } catch (error) {
      return error;
    }
  },

  // Verify JWT token
  verifyToken(token) {
    try {
      return jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
      return null;
    }
  },
};

export default common;
