import LikeDislike from "../models/likeDislikeModel.js";
import Post from "../models/postModel.js";

export const likeDislikePost = async (req, res) => {
  try {
    const { postId } = req.params;
    const { action, user_id } = req.body;

    // console.log(action, user_id, postId);

    // ensure post exists
    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    // console.log(true);

    let entry = await LikeDislike.findOne({
      post_id: postId,
      user_id: user_id,
    });
    // console.log(entry);

    if (entry) {
      entry.action = action;
      await entry.save();
    } else {
      entry = await LikeDislike.create({
        post_id: postId,
        user_id: user_id,
        action,
      });
    }

    return res.json({ message: `Post ${action}d successfully`, entry });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
