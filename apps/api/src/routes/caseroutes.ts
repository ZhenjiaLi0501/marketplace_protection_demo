import { Router } from "express";
import {
  getAllCases,
  getCaseById,
  createCase,
  updateCaseById,
  deleteCaseById,
  assignCaseById,
  updateCaseStatusById,
  getCaseActivities,
} from "../controller/case.controller";
import { authenticateToken } from "../middleware/authmiddleware";
import { requireRoles } from "../middleware/rolemiddleware";

const router = Router();

router.get("/", authenticateToken, getAllCases);
router.get("/:id", authenticateToken, getCaseById);
router.get("/:id/activities", authenticateToken, getCaseActivities);

router.post(
  "/",
  authenticateToken,
  requireRoles("admin", "manager", "analyst"),
  createCase,
);
router.put(
  "/:id",
  authenticateToken,
  requireRoles("admin", "manager", "analyst"),
  updateCaseById,
);
router.patch(
  "/:id/assign",
  authenticateToken,
  requireRoles("admin", "manager"),
  assignCaseById,
);
router.patch(
  "/:id/status",
  authenticateToken,
  requireRoles("admin", "manager"),
  updateCaseStatusById,
);

router.delete(
  "/:id",
  authenticateToken,
  requireRoles("admin", "manager"),
  deleteCaseById,
);

export default router;
