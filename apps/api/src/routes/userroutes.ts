import { Router } from "express";
import { getAnalysts, getUsers } from "../controller/usercontroller";
import { authenticateToken } from "../middleware/authmiddleware";
import { requireRoles } from "../middleware/rolemiddleware";

const router = Router();

router.get("/", authenticateToken, requireRoles("admin", "manager"), getUsers);
router.get(
  "/analysts",
  authenticateToken,
  requireRoles("admin", "manager"),
  getAnalysts,
);

export default router;
