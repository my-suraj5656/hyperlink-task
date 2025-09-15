import Codes from "../../../../config/status_code.js";
import { Post } from "../../../../database/Models/Post/post.js";
import en from "../../../../languages/en.js";
import middleware from "../../../../middleware/headerValidator.js";

const postModule = {
  // createpost
  async createPost(decryptData, res) {
    try {
      const post = await Post.create(decryptData);

      return middleware.sendApiResponse(
        res,
        Codes.SUCCESS,
        en.rest_post_created_success,
        post
      );
    } catch (error) {
      return middleware.sendApiResponse(res, Codes.ERROR, error.message, null);
    }
  },

  // updatepost
  async updatePost(id, decryptData, res) {
    try {
      const updatePost = await Post.findByIdAndUpdate(id, decryptData, {
        new: true,
      });

      if (!updatePost) {
        return middleware.sendApiResponse(
          res,
          Codes.NOT_FOUND,
          "Post not Found",
          updatePost
        );
      }
      return middleware.sendApiResponse(
        res,
        Codes.SUCCESS,
        "Post updated successfully",
        updatePost
      );
    } catch (error) {
      return middleware.sendApiResponse(res, Codes.ERROR, error.message, null);
    }
  },

  // deletepost
  async deletePost(id, res) {
    try {
      const existingPost = await Post.findById(id);
      if (!existingPost) {
        return middleware.sendApiResponse(
          res,
          Codes.VALIDATION_ERROR,
          "Post not exist with this id",
          null
        );
      }
      await Post.findByIdAndDelete(id);
      return middleware.sendApiResponse(
        res,
        Codes.SUCCESS,
        "Post deleted successfully",
        null
      );
    } catch (error) {
      return middleware.sendApiResponse(res, Codes.ERROR, error.message, null);
    }
  },

  // getpostpagination
  async getPostPagination(skip, l, res) {
    try {
      const totalRecords = await Post.countDocuments({});
      const newPostList = await Post.find().skip(skip).limit(l);
      return middleware.sendApiResponse(
        res,
        Codes.SUCCESS,
        "Post list successfully",
        {
          totalRecords: totalRecords,
          CurrentListLength: newPostList.length,
          List: newPostList,
        }
      );
    } catch (error) {
      return middleware.sendApiResponse(res, Codes.ERROR, error.message, null);
    }
  },

  // getOtherPostPagination
  async getOtherPostPagination(skip, l, id, res) {
    try {
      const newPostList = await Post.find({
        user_id: {
          $ne: id,
        },
      })
        .skip(skip)
        .limit(l);

      return middleware.sendApiResponse(
        res,
        Codes.SUCCESS,
        "Data fetched sucessfully",
        newPostList
      );
    } catch (error) {
      return middleware.sendApiResponse(res, Codes.ERROR, error.message, null);
    }
  },
};

export default postModule;
