import Codes from "../../../../config/status_code.js";
import User from "../../../../database/Models/User/user.js";
import en from "../../../../languages/en.js";
import middleware from "../../../../middleware/headerValidator.js";

const userModule = {
  // get all users
  async getAllUsers(res) {
    try {
      const allList = await User.find({});
      return middleware.sendApiResponse(
        res,
        Codes.SUCCESS,
        en.rest_keywords_user_alldata_successfound,
        allList
      );
    } catch (error) {
      return middleware.sendApiResponse(res, Codes.ERROR, error.message, null);
    }
  },

  // get user by id
  async getUserById(id, res) {
    const existingUser = await User.findById(id);
    if (!existingUser) {
      return middleware.sendApiResponse(
        res,
        Codes.NOT_FOUND,
        "User with this id not exist",
        null
      );
    }
    return middleware.sendApiResponse(
      res,
      Codes.SUCCESS,
      "User with this id fetched successfully",
      existingUser
    );
  },

  // update by id
  async updateUserById(id, decryptData, res) {
    try {
      const existingUser = await User.findByIdAndUpdate(id, decryptData, {
        new: true,
      });
      if (!existingUser) {
        return middleware.sendApiResponse(
          res,
          Codes.NOT_FOUND,
          "User not found",
          null
        );
      }
      return middleware.sendApiResponse(
        res,
        Codes.SUCCESS,
        "User Updated successfully",
        { user: existingUser }
      );
    } catch (error) {
      return middleware.sendApiResponse(res, Codes.ERROR, error.message, null);
    }
  },

  // delete user by id
  async deleteUserById(id, res) {
    const existingUser = await User.findById(id);
    if (!existingUser) {
      return middleware.sendApiResponse(
        res,
        Codes.NOT_FOUND,
        "User not found",
        null
      );
    }

    await User.findByIdAndUpdate(id, { is_deleted: true });

    // await User.findByIdAndDelete(id);
    return middleware.sendApiResponse(
      res,
      Codes.SUCCESS,
      "User Deleted successfully",
      null
    );
  },

  // user pagination
  async userPagination(l, skip, res) {
    try {
      const totalRecords = await User.countDocuments({});
      const newList = await User.find().skip(skip).limit(l);
      return middleware.sendApiResponse(
        res,
        Codes.SUCCESS,
        "Fetch list successfully",
        {
          totalRecords: totalRecords,
          CurrentListLength: newList.length,
          List: newList,
        }
      );
    } catch (error) {
      return middleware.sendApiResponse(res, Codes.ERROR, error.message, null);
    }
  },

  // filter by search
  async filterSearch(name, email, res) {
    const condition = [];
    if (name) {
      condition.push({ first_name: { $regex: name, $options: "i" } });
    }
    if (email) {
      condition.push({ email: { $regex: email, $options: "i" } });
    }
    const user = await User.find({
      $or: condition,
    });
    return middleware.sendApiResponse(
      res,
      Codes.SUCCESS,
      "User fetch successfully",
      user
    );
  },

  // get profile info
  async getProfile(req, res) {
    try {
      const userid = req.user.id;

      const user = await User.findById(userid).select("-password");
      if (!user) {
        return middleware.sendApiResponse(
          res,
          Codes.NOT_FOUND,
          "User not found",
          null
        );
      }

      // Return user profile
      return middleware.sendApiResponse(
        res,
        Codes.SUCCESS,
        "User profile fetched successfully",
        user
      );
    } catch (error) {
      return middleware.sendApiResponse(res, Codes.ERROR, error.message, null);
    }
  },
};

export default userModule;
