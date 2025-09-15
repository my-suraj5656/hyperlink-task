import express from "express";
import {
  addUsers,
  deleteUserById,
  getUserById,
  getUsers,
  updateUserById,
} from "../controllers/user.js";
const router = express.Router();

// getusers
router.get("/users", getUsers);

// get user by id;
router.get("/users/:id", getUserById);

// addusers
router.post("/adduser", addUsers);

// update user by id
router.put("/users/:id", updateUserById);

// delete user by id
router.delete("/deleteuser/:id", deleteUserById);

export default router;
