import { Response } from "express";
import { pool } from "../config/db";
import { AuthRequest } from "../middleware/authmiddleware";
import { getCachedJson, setCachedJson } from "../cache/cache";

export const getDashboardSummary = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.userId ? Number(req.user.userId) : 0;
    const role = req.user?.role || "guest";

    const cacheKey = `dashboard:summary:role:${role}:user:${userId}`;

    const cached = await getCachedJson(cacheKey);
    if (cached) {
      console.log("dashboard summary cache hit:", cacheKey);
      return res.json({
        success: true,
        data: cached,
        cached: true,
      });
    }

    console.log("dashboard summary cache miss:", cacheKey);

    let whereClause = "";
    const values: any[] = [];

    if (req.user?.role === "analyst") {
      whereClause = `WHERE analyst_user_id = $1`;
      values.push(userId);
    }

    const summaryResult = await pool.query(
      `
      SELECT
        COUNT(*)::int AS total,
        SUM(CASE WHEN status = 'Open' THEN 1 ELSE 0 END)::int AS open,
        SUM(CASE WHEN status = 'Under Review' THEN 1 ELSE 0 END)::int AS "underReview",
        SUM(CASE WHEN status = 'Resolved' THEN 1 ELSE 0 END)::int AS resolved,
        SUM(CASE WHEN status = 'Rejected' THEN 1 ELSE 0 END)::int AS rejected
      FROM cases
      ${whereClause}
      `,
      values,
    );

    const recentCasesResult = await pool.query(
      `
      SELECT
        id,
        title,
        marketplace,
        status,
        priority,
        analyst,
        updated_at AS "updatedAt"
      FROM cases
      ${whereClause}
      ORDER BY id DESC
      LIMIT 5
      `,
      values,
    );

    const payload = {
      total: summaryResult.rows[0].total ?? 0,
      open: summaryResult.rows[0].open ?? 0,
      underReview: summaryResult.rows[0].underReview ?? 0,
      resolved: summaryResult.rows[0].resolved ?? 0,
      rejected: summaryResult.rows[0].rejected ?? 0,
      recentCases: recentCasesResult.rows,
    };

    await setCachedJson(cacheKey, payload, 60);

    res.json({
      success: true,
      data: payload,
      cached: false,
    });
  } catch (error) {
    console.error("Error fetching dashboard stats:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch dashboard summary",
    });
  }
};
