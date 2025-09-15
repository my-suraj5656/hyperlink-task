import cryptoLib from "cryptlib";
import GLOBALS from "../config/constants.js";
import Validator from "validatorjs";
import Codes from "../config/status_code.js";
import en from "../languages/en.js";
import DeviceInfo from "../database/Models/User/DeviceInfo.js";
import common from "../config/common.js";

// Function is for decryption
const decryption = (encryptData) => {
  try {
    const shaKey = cryptoLib.getHashSha256(GLOBALS.KEY, 32);
    const response = cryptoLib.decrypt(encryptData, shaKey, GLOBALS.IV);    
    return JSON.parse(response);
  } catch (error) {
    console.log("Decryption error:- ", error.message);
  }
};

// Function to send response
const sendApiResponse = (res, resCode, msgKey, resData) => {
  const responsejson = {
    code: resCode,
    message: msgKey,
  };

  if (resData !== null) {
    responsejson.data = resData;
  }
  // const encryptedResponse = encryption(responsejson);
  return res.status(resCode).json(responsejson);
};

// Function is for encryption
const encryption = (data) => {
  try {
    const shaKey = cryptoLib.getHashSha256(GLOBALS.KEY, 32);
    const response = cryptoLib.encrypt(
      JSON.stringify(data),
      shaKey,
      GLOBALS.IV
    );
    return response;
  } catch (error) {
    console.log("Encryption error:- ", error.message);
  }
};

// Check Validation Rules
const checkValidationRules = (request, rules) => {
  try {
    const v = new Validator(request, rules);
    const validator = {
      status: true,
    };
    if (v.fails()) {
      const ValidatorErrors = v.errors.all();
      validator.status = false;
      for (const key in ValidatorErrors) {
        validator.error = ValidatorErrors[key][0];
        break;
      }
    }
    return validator;
  } catch (error) {
    console.log("checkValidatorRules error:- ", error.message);
  }
  return false;
};

// Function validate token
const validateHeaderToken = async (req, res, next) => {
  try {
    const authHeader = req.headers["authorization"];
    if (!authHeader) {
      return sendApiResponse(
        res,
        Codes.UNAUTHORIZED,
        en.rest_keywords_token_not_provided,
        null
      );
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
      return middleware.sendApiResponse(
        res,
        Codes.UNAUTHORIZED,
        "Invalid token",
        null
      );
    }

    // Check if token exists in device DB
    const device = await DeviceInfo.findOne({ token });
    if (!device) {
      return sendApiResponse(
        res,
        Codes.UNAUTHORIZED,
        en.rest_keywords_tokeninvalid,
        null
      );
    }

    // Verify JWT
    const decoded = common.verifyToken(token);
    if (!decoded) {
      return sendApiResponse(
        res,
        Codes.UNAUTHORIZED,
        en.rest_keywords_tokeninvalid,
        null
      );
    }

    req.user = { id: decoded._id, email: decoded.email };
    next();
  } catch (error) {
    return sendApiResponse(
      res,
      Codes.UNAUTHORIZED,
      en.rest_keywords_tokeninvalid,
      null
    );
  }
};

export default {
  encryption,
  decryption,
  checkValidationRules,
  sendApiResponse,
  validateHeaderToken,
};
