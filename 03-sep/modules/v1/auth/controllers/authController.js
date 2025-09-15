import middleware from "../../../../middleware/headerValidator.js";
import validatorRules from "../../validation_rules.js";
import authModule from "../module/auth_module.js";
import Codes from "../../../../config/status_code.js";

const authController = {
  // Function for SignUp for user
  signup(req, res) {
    try {
      const { data: encryptData } = req.body;
      const decryptData = middleware.decryption(encryptData);

      const valid = middleware.checkValidationRules(
        decryptData,
        validatorRules.signupValidation
      );

      if (valid.status) {
        return authModule.signup(decryptData, res);
      } else {
        return middleware.sendApiResponse(
          res,
          Codes.VALIDATION_ERROR,
          valid.error,
          null
        );
      }
    } catch (error) {
      return middleware.sendApiResponse(res, Codes.ERROR, error.message, null);
    }
  },

  // Function for Login  for user
  login(req, res) {
    try {
      const { data: encryptData } = req.body;
      const decryptData = middleware.decryption(encryptData);
      // console.log(decryptData);

      const valid = middleware.checkValidationRules(
        decryptData,
        validatorRules.loginValidation
      );
      if (valid.status) {
        return authModule.login(decryptData, res);
      } else {
        return middleware.sendApiResponse(
          res,
          Codes.VALIDATION_ERROR,
          valid.error,
          null
        );
      }
    } catch (error) {
      return middleware.sendApiResponse(res, Codes.ERROR, error.message, null);
    }
  },

  // Function for Logout for user
  logout(req, res) {
    return authModule.logout(req, res);
  },

  // Function for encrytion
  encrypt(req, res) {
    try {
      const data = req.body;
      const encryptData = middleware.encryption(data);
      return middleware.sendApiResponse(
        res,
        Codes.SUCCESS,
        "Encrypted successfully",
        encryptData
      );
    } catch (error) {
      return middleware.sendApiResponse(res, Codes.ERROR, error, null);
    }
  },
};

export default authController;
