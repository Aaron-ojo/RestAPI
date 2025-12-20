import { protect } from "../middleware/authMiddleware.js";
import express from "express";
import {
  getUsers,
  getUser,
  createUser,
  updateUser,
  deleteUser,
  loginUser,
} from "../controllers/usersController.js";

const router = express.Router();

router.get("/", getUsers);
router.get("/:id", protect, getUser);
router.post("/register", createUser);
router.put("/:id", protect, updateUser);
router.delete("/:id", protect, deleteUser);
router.post("/login", loginUser);

export default router;
