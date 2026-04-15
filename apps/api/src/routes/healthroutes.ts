import { Router, Request, Response } from "express";
import { pool } from "../config/db";
import { ok } from "node:assert";

const router = Router();

router.get("/health", async (req: Request, res: Response) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json({
      ok: true,
      message: "API and database are running",
      databaseTime: result.rows[0].now,
    });
  } catch (error) {
    console.error("Health check failed:", error);
    res.status(500).json({
      ok: false,
      messsage: "database connection failed",
    });
  }
});

export default router;
