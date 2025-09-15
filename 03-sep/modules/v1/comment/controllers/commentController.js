import commentModule from "../module/comment_module.js";

const commentController = {
  // createcomment
  createComment(req, res) {
    const { postId } = req.params;
    const { user_id, comment } = req.body;

    return commentModule.createComment(postId, user_id, comment);
  },
};

export default commentController;
