import express from "express";
import userController from "../controllers/userController.js";
const router = express.Router();

// getalluser
router.get("/getallusers", userController.getAllUsers);

// getuserbyid
router.get("/userbyid", userController.getUserById);

// updateuserbyid
router.put("/updateuser", userController.updateUserById);

// deleteuserbyid
router.delete("/deleteuser", userController.deleteUserById);

// get list user by pagination
router.get("/userpagination", userController.userPagination);

// filter by search name and email
router.get("/search", userController.filterSearch);

// getprofileinfo
router.get("/getprofile", userController.getProfile);

export default router;
