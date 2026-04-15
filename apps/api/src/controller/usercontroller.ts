import { Request, Response } from "express";
import { pool } from "../config/db";
import { AuthRequest } from "../middleware/authmiddleware";
import { getCachedJson, setCachedJson } from "../cache/cache";

export const getAnalysts = async (req: Request, res: Response) => {
  try {
    const cacheKey = "users:analysts";
    const cached = await getCachedJson(cacheKey);
    if (cached) {
      console.log("analysts cache hit");
      return res.json({
        success: true,
        data: cached,
        cached: true,
      });
    }
    const result = await pool.query(
      `
            SELECT id, name
            , email
            ,role
            FROM users
            WHERE role = 'analyst'
            ORDER BY name ASC
            `,
    );
    await setCachedJson(cacheKey, result.rows, 300); // Cache for 5 minutes
    res.json({
      success: true,
      data: result.rows,
      cached: false,
    });
  } catch (error) {
    console.error("Error fetching analysts:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch analysts",
    });
  }
};
export const getUsers = async (req: AuthRequest, res: Response) => {
  try {
    const role = req.user?.role || "guest";
    const cacheKey = `users:list:${role}`;
    const cached = await getCachedJson(cacheKey);
    if (cached) {
      console.log("users cache hit:", cacheKey);
      return res.json({
        success: true,
        data: cached,
        cached: true,
      });
    }
    let query = `
            SELECT id, name
            , email
            ,role,
            created_at AS "createdAt"
            FROM users
            `;

    if (req.user?.role === "manager") {
      query += `WHERE role = 'analyst' `;
    }
    const result = await pool.query(query);
    await setCachedJson(cacheKey, result.rows, 60); // Cache for 1 minute
    res.json({
      success: true,
      data: result.rows,
      cached: false,
    });
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch users",
    });
  }
};
