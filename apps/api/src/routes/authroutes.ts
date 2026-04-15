import { Router } from "express";
import {
  login,
  logout,
  me,
  registerByInvite,
} from "../controller/authcontroller";
import { authenticateToken } from "../middleware/authmiddleware";

const router = Router();

router.post("/login", login);
router.post("/logout", logout);
router.get("/me", authenticateToken, me);
router.post("/register-by-invite", registerByInvite);
export default router;
