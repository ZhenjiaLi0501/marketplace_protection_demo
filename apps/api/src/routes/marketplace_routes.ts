import { Router } from "express";
import { submiteCaseTomarketplace } from "../controller/marketplace_controller";
import { authenticateToken } from "../middleware/authmiddleware";
import { requireRoles } from "../middleware/rolemiddleware";

const router = Router();

router.post(
  "/submit/:caseId",
  authenticateToken,
  requireRoles("analyst", "admin", "manager"),
  submiteCaseTomarketplace,
);
export default router;
