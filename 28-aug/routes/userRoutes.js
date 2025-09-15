import express from "express";
import {
  createUser,
  deleteUserById,
  filterUser,
  getAllUsers,
  getUserById,
  loginUser,
  updateUserById,
  userPagination,
} from "../controllers/userControllers.js";
const router = express.Router();

// create user;
router.post("/createuser", createUser);

// getalluser
router.get("/getallusers", getAllUsers);

// getuserbyid
router.get("/userbyid/:id", getUserById);

// updateuserbyid
router.put("/updateuser", updateUserById);

// userasperpagination
router.get("/userpagination", userPagination);

// deleteuserbyid
router.delete("/deleteuser/:id", deleteUserById);

// filtersearch
router.get("/search", filterUser);

// userlogin
router.post("/loginuser", loginUser);

export default router;
