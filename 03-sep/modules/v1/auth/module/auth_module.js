import User from "../../../../database/Models/User/user.js";
import common from "../../../../config/common.js";
import Codes from "../../../../config/status_code.js";
import middleware from "../../../../middleware/headerValidator.js";
import en from "../../../../languages/en.js";
import DeviceInfo from "../../../../database/Models/User/DeviceInfo.js";

const authModel = {
  // signup
  async signup(decryptData, res) {
    try {
      const checEmailUnique = await common.checkUniqueEmail(decryptData);

      if (checEmailUnique) {
        return middleware.sendApiResponse(
          res,
          Codes.VALIDATION_ERROR,
          en.rest_keywords_duplicate_email
        );
      }

      const hashpassword = await common.hashPassword(decryptData.password);
      decryptData.password = hashpassword;

      const newUser = new User(decryptData);
      await newUser.save();

      return middleware.sendApiResponse(
        res,
        Codes.SUCCESS,
        en.rest_signup_added_success,
        null
      );
    } catch (error) {
      return middleware.sendApiResponse(res, Codes.ERROR, error, null);
    }
  },

  // Login
  async login(decryptData, res) {
    try {
      const email = decryptData.email;
      const password = decryptData.password;
      const device_type = decryptData.device_type;
      const device_name = decryptData.device_name;
      const model_name = decryptData.model_name;
      const uuid = decryptData.uuid;
      const os_version = decryptData.os_version;
      const ip = decryptData.ip;

      // Check user exists
      const user = await User.findOne({ email });
      if (!user) {
        return middleware.sendApiResponse(
          res,
          Codes.UNAUTHORIZED,
          en.rest_keywords_invalid_logindetails,
          null
        );
      }

      // Check password
      const isPassCorrect = await common.comparePassword(
        password,
        user.password
      );
      if (!isPassCorrect) {
        return middleware.sendApiResponse(
          res,
          Codes.UNAUTHORIZED,
          en.rest_keywords_invalid_logindetails,
          null
        );
      }

      // Generate token
      const token = common.generateToken({ email: user.email, _id: user._id });

      // Save device info
      await DeviceInfo.findOneAndUpdate(
        { user_id: user._id, uuid: uuid },
        {
          user_id: user._id,
          token: token,
          device_type,
          device_name,
          model_name,
          uuid,
          os_version,
          ip,
        },
        { upsert: true, new: true }
      );

      return middleware.sendApiResponse(
        res,
        Codes.SUCCESS,
        en.rest_keywords_user_login_success,
        {
          token: token,
          user: {
            _id: user._id,
            first_name: user.first_name,
            last_name: user.last_name,
            email: user.email,
          },
        }
      );
    } catch (error) {
      return middleware.sendApiResponse(res, Codes.ERROR, error.message, null);
    }
  },

  //Logout
  async logout(req, res) {
    try {
      const authHeader = req.headers["authorization"];
      const token = authHeader.split(" ")[1];

      // Remove token from DeviceInfo
      await DeviceInfo.findOneAndUpdate({ token: token }, { token: null });

      return middleware.sendApiResponse(
        res,
        Codes.SUCCESS,
        "Logout successful",
        null
      );
    } catch (error) {
      return middleware.sendApiResponse(res, Codes.ERROR, error.message, null);
    }
  },
};

export default authModel;
