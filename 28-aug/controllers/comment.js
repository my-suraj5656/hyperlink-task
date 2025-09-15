import Post from "../models/postModel.js";
import Comment from "../models/commentModel.js";

// add comment to post
export const addComment = async (req, res) => {
  try {
    const { postId } = req.params;
    const { user_id, content } = req.body;
    const comment = await Comment.create({
      user_id: user_id,
      post_id: postId,
      content: content,
    });

    return res
      .status(201)
      .json({ message: "Add comment successfully", comment });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// edit comment to post
export const editComment = async (req, res) => {
  try {
    const { postId } = req.params;
    const { user_id, content } = req.body;

    const newUpdateComment = await Comment.findOneAndUpdate(
      { post_id: postId, user_id: user_id },
      {
        content: content,
      },
      {
        new: true,
      }
    );
    if (!newUpdateComment) {
      return res.status(400).json({ message: "Comment not exist" });
    }
    return res
      .status(201)
      .json({ message: "Edit comment successfully", newUpdateComment });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// delete comment to post
export const deleteComment = async (req, res) => {
  try {
    const { commentId } = req.params;
    const { user_id } = req.body;
    const deleteComment = await Comment.findOneAndDelete({
      _id: commentId,
      user_id: user_id,
    });
    if (!deleteComment) {
      return res.status(400).json({ message: "Comment not exist" });
    }
    return res.status(201).json({ message: "Delete comment successfully" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// list all comment
export const getAllComment = async (req, res) => {
  try {
    const { postId } = req.params;
    const allComment = await Comment.find({ post_id: postId }).populate(
      "user_id",
      "name email"
    );
    return res
      .status(200)
      .json({ message: "Comments fetch successfully", allComment });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
