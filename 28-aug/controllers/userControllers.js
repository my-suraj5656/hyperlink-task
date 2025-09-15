import User from "../models/userModel.js";
import bcrypt from "bcrypt";

// create-user
export const createUser = async (req, res) => {
  try {
    const {
      id,
      name,
      email,
      password,
      phone_no,
      address,
      gender,
      company_name,
      status,
    } = req.body;

    const existinguser = await User.findOne({ email });
    if (existinguser) {
      return res.status(400).json({ message: "User already exist" });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const user = new User({
      id,
      name,
      email,
      password: hashPassword,
      phone_no,
      address,
      gender,
      company_name,
      status,
    });
    await user.save();
    return res.status(201).json({ message: "User created successfully", user });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error", error });
  }
};

// read-user
export const getAllUsers = async (req, res) => {
  try {
    const allList = await User.find({});
    return res
      .status(201)
      .json({ message: "Fetched list successfully", allList });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error", error });
  }
};

// get-user
export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const existingUser = await User.findById(id);
    if (!existingUser) {
      return res
        .status(400)
        .json({ message: `User with this id ${id} not exist` });
    }
    return res
      .status(200)
      .json({ message: "User fetch Successfully", existingUser });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error", error });
  }
};

// update-user-id
export const updateUserById = async (req, res) => {
  try {
    const { id } = req.query;

    const updatedUser = await User.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    return res
      .status(200)
      .json({ message: "Updated user successfully", user: updatedUser });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error", error });
  }
};

// delete-user
export const deleteUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const existingUser = await User.findById(id);
    if (!existingUser) {
      return res
        .status(400)
        .json({ message: `User with this id ${id} not exist` });
    }

    await User.findByIdAndDelete(id);
    return res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error", error });
  }
};

// list user with pagination
export const userPagination = async (req, res) => {
  try {
    const { page = 1, limit = 3 } = req.query;
    const p = Number(page);
    const l = Number(limit);
    const skip = (p - 1) * l;
    const newFindList = await User.find().skip(skip).limit(l);
    res.status(201).json({ newFindList, TotalRecords: newFindList.length });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error", error });
  }
};

// filter and search by name and email;
export const filterUser = async (req, res) => {
  try {
    const { name, email } = req.query;

    const condition = [];
    if (name) {
      condition.push({ name: new RegExp(name, "i") });
    }
    if (email) {
      condition.push({ email: new RegExp(email, "i") });
    }

    if (condition.length === 0) {
      return res
        .status(400)
        .json({ message: "Please provide and name and email" });
    }

    const newFilterUserList = await User.find({
      $or: condition,
    });

    if (newFilterUserList.length === 0) {
      return res.status(400).json({ message: "No matching found" });
    }

    return res
      .status(201)
      .json({ message: "Fetch user successfully ", newFilterUserList });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error", error });
  }
};

// login
export const loginUser = async (req, res) => {
  try {
    const { name, password } = req.body;

    const existingUser = await User.findOne({ name });
    if (!existingUser) {
      return res.status(400).json({ message: "User not found" });
    }
    const isMatch = await bcrypt.compare(password, existingUser.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid Credential" });
    }
    return res.status(200).json({ message: "User login Successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error", error });
  }
};
