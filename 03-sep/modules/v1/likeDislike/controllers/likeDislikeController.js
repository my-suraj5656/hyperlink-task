import likeDislikeModule from "../module/likedislike_module.js";
import middleware from "../../../../middleware/headerValidator.js";
import Codes from "../../../../config/status_code.js";

const likeDislikeController = {
  // react to post
  reactToPost(req, res) {
    const { postId } = req.params;
    const { user_id, action } = req.body;
    // console.log(postId, user_id, action);

    const contraintsAction = ["like", "dislike", "none"];
    if (!contraintsAction.includes(action)) {
      return middleware.sendApiResponse(
        res,
        Codes.VALIDATION_ERROR,
        "Invalid action",
        null
      );
    }

    return likeDislikeModule.reactToPost(postId, user_id, action, res);
  },
};

export default likeDislikeController;
