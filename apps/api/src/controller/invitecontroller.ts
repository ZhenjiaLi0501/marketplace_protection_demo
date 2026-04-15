import { AuthRequest } from "../middleware/authmiddleware";
import { Response } from "express";
import { pool } from "../config/db";
import { generateInviteToken, hashInviteToken } from "../utils/invite";
import { getCachedJson, setCachedJson } from "../cache/cache";
import { enqueueInviteCreatedJob } from "../queue/producers";
import { deleteCacheByPattern } from "../cache/cache";
import dotenv from "dotenv";

dotenv.config();

const ALLOWED_ROLES = ["admin", "manager", "analyst"] as const;

export const createInvite = async (req: AuthRequest, res: Response) => {
  try {
    const { email, role } = req.body;
    if (!email || !role) {
      return res
        .status(400)
        .json({ success: false, message: "Email and role are required" });
    }
    if (!ALLOWED_ROLES.includes(role)) {
      return res.status(400).json({ success: false, message: "Invalid role" });
    }
    if (req.user?.role !== "manager" && role !== "analyst") {
      return res.status(403).json({
        success: false,
        message: "Managers can only invite analysts",
      });
    }
    const normalizedEmail = email.trim().toLowerCase();

    const exitingUserResult = await pool.query(
      `SELECT id
             FROM users
             WHERE LOWER(email) = LOWER($1)`,
      [normalizedEmail],
    );
    if (exitingUserResult.rows.length > 0) {
      return res.status(409).json({
        success: false,
        message: "A user with this email already exists",
      });
    }
    const exitingInviteResult = await pool.query(
      `SELECT id
            FROM user_invites
            WHERE LOWER(email) = LOWER($1)
                AND accepted_at IS NULL
                AND expires_at > NOW()`,
      [normalizedEmail],
    );
    if (exitingInviteResult.rows.length > 0) {
      return res.status(409).json({
        success: false,
        message: "An active invite for this email already exists",
      });
    }
    const rawToken = generateInviteToken();
    const tokenHash = hashInviteToken(rawToken);
    const inviteExpiresHours = Number(process.env.INVITE_EXPIRES_HOURS || 72);
    const expiresAt = new Date(
      Date.now() + inviteExpiresHours * 60 * 60 * 1000,
    );

    const result = await pool.query(
      `INSERT INTO user_invites(
                email,
                role,
                invite_token_hash,
                invited_by_user_id,
                expires_at
            )
                VALUES ($1, $2, $3, $4, $5)
                RETURNING
                    id,
                    email,
                    role,
                    expires_at AS "expiresAt",
                    created_at AS "createdAt"
                `,
      [
        normalizedEmail,
        role,
        tokenHash,
        req.user?.userId ? Number(req.user.userId) : null,
        expiresAt,
      ],
    );
    const inviteLink = `${process.env.APP_BASE_URL}/register/invite?token=${rawToken}`;
    await enqueueInviteCreatedJob({
      inviteId: result.rows[0].id,
      email: normalizedEmail,
      role,
      inviteLink,
      invitedByName: req.user?.name || "Unknown",
    });
    await deleteCacheByPattern("invites:list*");
    res.status(201).json({
      success: true,
      message: "Invite created successfully",
      data: {
        ...result.rows[0],
        inviteLink,
      },
    });
  } catch (error) {
    console.error("Error creating invite:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to create invite",
    });
  }
};

export const getInviteByToken = async (req: AuthRequest, res: Response) => {
  try {
    const rawToken = req.params.token;

    if (typeof rawToken !== "string" || rawToken.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Token is required",
      });
    }

    const tokenHash = hashInviteToken(rawToken);
    const result = await pool.query(
      `SELECT
                id,
                email,
                role,
                expires_at AS "expiresAt",
                accepted_at AS "acceptedAt"
            FROM user_invites
            WHERE invite_token_hash = $1`,
      [tokenHash],
    );
    if (result.rows.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Invite not found" });
    }
    const invite = result.rows[0];
    if (invite.acceptedAt) {
      return res
        .status(400)
        .json({ success: false, message: "Invite has already been accepted" });
    }
    if (new Date(invite.expiresAt).getTime() < Date.now()) {
      return res
        .status(400)
        .json({ success: false, message: "Invite has expired" });
    }
    console.log("getInviteByToken payload =", {
      email: invite.email,
      role: invite.role,
      expiresAt: invite.expiresAt,
    });
    return res.json({
      success: true,
      data: {
        email: invite.email,
        role: invite.role,
        expiresAt: invite.expiresAt,
      },
    });
  } catch (error) {
    console.error("getInviteByToken error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve invite",
    });
  }
};

export const getInvites = async (req: AuthRequest, res: Response) => {
  try {
    const role = req.user?.role || "guest";
    const cacheKey = `invites:list:${role}`;
    const cached = await getCachedJson(cacheKey);
    if (cached) {
      console.log("invites cache hit:", cacheKey);
      return res.json({
        success: true,
        data: cached,
        cached: true,
      });
    }
    let query = `
      SELECT
        ui.id,
        ui.email,
        ui.role,
        ui.expires_at AS "expiresAt",
        ui.accepted_at AS "acceptedAt",
        ui.created_at AS "createdAt",
        ui.invited_by_user_id AS "invitedByUserId",
        u.name AS "invitedByName",
        CASE
          WHEN ui.accepted_at IS NOT NULL THEN 'accepted'
          WHEN ui.expires_at < NOW() THEN 'expired'
          ELSE 'pending'
        END AS status
      FROM user_invites ui
      LEFT JOIN users u ON u.id = ui.invited_by_user_id
    `;

    const values: any[] = [];

    if (req.user?.role === "manager") {
      query += ` WHERE ui.role = 'analyst'`;
    }

    query += ` ORDER BY ui.created_at DESC`;

    const result = await pool.query(query, values);
    await setCachedJson(cacheKey, result.rows, 60); // Cache for 1 minute
    return res.json({
      success: true,
      data: result.rows,
      cached: false,
    });
  } catch (error) {
    console.error("getInvites error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch invites",
    });
  }
};
