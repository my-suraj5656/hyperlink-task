import Codes from "../../../../config/status_code.js";
import { LikeDislike } from "../../../../database/Models/Post/post.js";
import middleware from "../../../../middleware/headerValidator.js";

const likeDislikeModule = {
  // react to post
  async reactToPost(postId, user_id, action, res) {
    try {
      const reaction = await LikeDislike.findOneAndUpdate(
        {
          user_id: user_id,
          post_id: postId,
        },
        { action },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
      return middleware.sendApiResponse(
        res,
        Codes.SUCCESS,
        "Post and like & dislike updated successfully",
        reaction
      );
    } catch (error) {
      return middleware.sendApiResponse(res, Codes.ERROR, error.message, null);
    }
  },
};

export default likeDislikeModule;
