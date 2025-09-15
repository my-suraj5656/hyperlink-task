import Post from "../models/postModel.js";

// create post
export const createPost = async (req, res) => {
  try {
    const { title, content, status, user_id } = req.body;
    const post = await Post.create({
      user_id: user_id,
      title,
      content,
      status,
    });
    return res.status(201).json({ message: "Post created successfully", post });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error", error });
  }
};

// update post
export const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedUser = await Post.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    if (!updatedUser) {
      return res.status(404).json({ message: "Post with id not exits" });
    }

    return res
      .status(200)
      .json({ message: "Updated post successfully", post: updatedUser });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error", error });
  }
};

// delete post
export const deletePostById = async (req, res) => {
  try {
    const { id } = req.params;
    const existingUser = await Post.findById(id);
    if (!existingUser) {
      return res
        .status(400)
        .json({ message: `Post with this id ${id} not exist` });
    }

    await Post.findByIdAndDelete(id);
    return res.status(200).json({ message: "Post deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error", error });
  }
};

// get all user post with pagination
export const getAllUserPost = async (req, res) => {
  try {
    const { page = 1, limit = 3 } = req.query;
    const p = Number(page);
    const l = Number(limit);
    const skip = (p - 1) * l;
    const allPostList = await Post.find({})
      .skip(skip)
      .limit(l)
      .populate("user_id", "name");
    return res
      .status(201)
      .json({ message: "Fetched User Post list successfully", allPostList });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error", error });
  }
};

// get single user post with pagination
export const getSingleUserPostById = async (req, res) => {
  try {
    const { id } = req.params;
    const { page = 1, limit = 3 } = req.query;

    const p = Number(page);
    const l = Number(limit);
    const skip = (p - 1) * l;

    const posts = await Post.find({ user_id: id }).skip(skip).limit(l);

    const totalPosts = await Post.countDocuments({ user_id: id });

    if (!posts.length) {
      return res
        .status(404)
        .json({ success: false, message: "No posts found for this user" });
    }

    return res.status(200).json({
      message: "Fetched user posts successfully",
      user_id: id,
      page: p,
      limit: l,
      totalPosts,
      posts,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Internal Server Error", error });
  }
};

// getmypost if logged in user
export const getMyPost = async (req, res) => {
  try {
    const { page = 1, limit = 3 } = req.query;
    const p = Number(page);
    const l = Number(limit);
    const skip = (p - 1) * l;
    const allPostList = await Post.find({})
      .skip(skip)
      .limit(l)
      .populate("user_id", "name");
    return res
      .status(201)
      .json({ message: "Fetched User Post list successfully", allPostList });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error", error });
  }
};
