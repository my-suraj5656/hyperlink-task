import Codes from "../../../../config/status_code.js";
import middleware from "../../../../middleware/headerValidator.js";
import userModule from "../module/user_module.js";

const userController = {
  // Function to get all users
  getAllUsers(req, res) {
    return userModule.getAllUsers(res);
  },

  // Function to get user by id
  getUserById(req, res) {
    const userid = req.user.id;
    return userModule.getUserById(userid, res);
  },

  // Function to update user by id
  updateUserById(req, res) {
    const userid = req.user.id;
    const encryptdata = req.body.data;
    const decryptData = middleware.decryption(encryptdata);
    return userModule.updateUserById(userid, decryptData, res);
  },

  // Function to delete user by id
  deleteUserById(req, res) {
    const userid = req.user.id;
    return userModule.deleteUserById(userid, res);
  },

  // Function to get user by pagination
  userPagination(req, res) {
    const { page = 1, limit = 2 } = req.query;
    const p = Number(page);
    const l = Number(limit);
    if (isNaN(p) || isNaN(l) || p <= 0 || l <= 1) {
      return middleware.sendApiResponse(
        res,
        Codes.VALIDATION_ERROR,
        "Page and Limit must be positive number",
        null
      );
    }

    const skip = (p - 1) * l;
    return userModule.userPagination(l, skip, res);
  },

  // Function to search by name and email
  filterSearch(req, res) {
    const { name, email } = req.query;
    // console.log(name, email);
    if (!name && !email) {
      return middleware.sendApiResponse(
        res,
        Codes.VALIDATION_ERROR,
        "Name and Email must be required",
        null
      );
    }
    return userModule.filterSearch(name, email, res);
  },

  // Function to get profile
  getProfile(req, res) {
    try {
      return userModule.getProfile(req, res);
    } catch (error) {
      return middleware.sendApiResponse(res, Codes.ERROR, error.message, null);
    }
  },
};

export default userController;
