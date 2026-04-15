import { Router } from "express";
import { getDashboardSummary } from "../controller/dashboardcontroller";
import { authenticateToken } from "../middleware/authmiddleware";

const router = Router();

router.get("/summary", authenticateToken, getDashboardSummary);

export default router;
