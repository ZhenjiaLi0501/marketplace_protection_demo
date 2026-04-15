import { Router } from "express";
import {
  createInvite,
  getInviteByToken,
  getInvites,
} from "../controller/invitecontroller";
import { authenticateToken } from "../middleware/authmiddleware";
import { requireRoles } from "../middleware/rolemiddleware";

const router = Router();

router.post(
  "/",
  authenticateToken,
  requireRoles("admin", "manager"),
  createInvite,
);

router.get("/:token", getInviteByToken);
router.get(
  "/",
  authenticateToken,
  requireRoles("admin", "manager"),
  getInvites,
);

export default router;
