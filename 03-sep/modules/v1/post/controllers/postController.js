import Codes from "../../../../config/status_code.js";
import middleware from "../../../../middleware/headerValidator.js";
import validatorRules from "../../validation_rules.js";
import postModule from "../module/post_module.js";

const postController = {
  // createpost
  createPost(req, res) {
    try {
      const { data: encryptData } = req.body;
      const decryptData = middleware.decryption(encryptData);
      // console.log(decryptData);

      const valid = middleware.checkValidationRules(
        decryptData,
        validatorRules.postValidation
      );
      if (valid.status) {
        return postModule.createPost(decryptData, res);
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

  // updatepost
  updatepost(req, res) {
    try {
      const { id } = req.params;
      const { data: encryptData } = req.body;
      const decryptData = middleware.decryption(encryptData);

      const valid = middleware.checkValidationRules(
        decryptData,
        validatorRules.updatePostValidation
      );
      // console.log(valid);

      if (valid) {
        return postModule.updatePost(id, decryptData, res);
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

  // deletepost
  deletePost(req, res) {
    const { id } = req.params;
    return postModule.deletePost(id, res);
  },

  // get post with pagination
  getPostPagination(req, res) {
    const { page = 1, limit = 2 } = req.query;
    const p = Number(page);
    const l = Number(limit);

    if (isNaN(p) || isNaN(l) || p <= 0 || l <= 0) {
      return middleware.sendApiResponse(
        res,
        Codes.VALIDATION_ERROR,
        "Page and Limit must be positive number",
        null
      );
    }

    const skip = (p - 1) * l;
    return postModule.getPostPagination(skip, l, res);
  },

  // get other post with pagination
  getOtherPostPagination(req, res) {
    try {
      const { id } = req.params;
      const { page = 1, limit = 2 } = req.query;
      const p = Number(page);
      const l = Number(limit);

      if (isNaN(p) || isNaN(l) || p <= 0 || l <= 0) {
        return middleware.sendApiResponse(
          res,
          Codes.VALIDATION_ERROR,
          "Page and Limit must be positive number",
          null
        );
      }
      const skip = (p - 1) * l;

      return postModule.getOtherPostPagination(skip, l, id, res);
    } catch (error) {
      return middleware.sendApiResponse(res, Codes.ERROR, error.message, null);
    }
  },
};

export default postController;
