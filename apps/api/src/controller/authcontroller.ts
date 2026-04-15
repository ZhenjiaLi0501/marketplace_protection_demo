import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt, { type Secret, type SignOptions } from "jsonwebtoken";
import dotenv from "dotenv";
import { pool } from "../config/db";
import { deleteCacheByPattern } from "../cache/cache";
import { AuthRequest, JwtUserPayload } from "../middleware/authmiddleware";
import { hashInviteToken } from "../utils/invite";
import { dot } from "node:test/reporters";

dotenv.config();
const JWT_SECRET: Secret = process.env.JWT_SECRET || "dev_jwt_secret_change_me";
const JWT_EXPIRES_IN: SignOptions["expiresIn"] =
  (process.env.JWT_EXPIRES_IN as SignOptions["expiresIn"]) || "1d";

function getCookieOptions() {
  const isProduction = process.env.NODE_ENV === "production";
  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax" as const,
    maxAge: 1000 * 60 * 60 * 24, // 1 day
    path: "/",
  };
}

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }
    const result = await pool.query(
      `
            SELECT
                id,
                name,
                email,
                password_hash AS "passwordHash",
                role
            FROM users
            WHERE email = $1`,
      [email],
    );
    if (result.rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }
    const user = result.rows[0];
    const matched = await bcrypt.compare(password, user.passwordHash);
    if (!matched) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }
    const jwtSecret = process.env.JWT_SECRET as Secret;
    if (!jwtSecret) {
      return res.status(500).json({
        success: false,
        message: "JWT_SECRET is not configured",
      });
    }
    const payload: JwtUserPayload = {
      userId: Number(user.id),
      name: user.name,
      email: user.email,
      role: user.role,
    };
    const token = jwt.sign(payload, JWT_SECRET, {
      expiresIn: JWT_EXPIRES_IN,
    });
    res.cookie("accessToken", token, getCookieOptions());
    res.json({
      success: true,
      message: "Login successful",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      success: false,
      message: "An error occurred during login",
    });
  }
};

export const logout = (req: Request, res: Response) => {
  try {
    res.clearCookie("accessToken", getCookieOptions());
    return res.json({
      success: true,
      message: "Logout successful",
    });
  } catch (error) {
    console.error("Logout error:", error);
    res.status(500).json({
      success: false,
      message: "An error occurred during logout",
    });
  }
};

export const me = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: No user information found",
      });
    }
    res.json({
      success: true,
      data: req.user,
    });
  } catch (error) {
    console.error("Error fetching user info:", error);
    res.status(500).json({
      success: false,
      message: "An error occurred while fetching user info",
    });
  }
};

export const registerByInvite = async (req: Request, res: Response) => {
  const client = await pool.connect();
  try {
    const { token, name, password } = req.body;
    if (!token || !name || !password) {
      return res.status(400).json({
        success: false,
        message: "Token, name, and password are required",
      });
    }
    const tokenHash = hashInviteToken(token);
    await client.query("BEGIN");
    const inviteResult = await client.query(
      `SELECT
                id,
                email,
                role,
                expires_at AS "expiresAt",
                accepted_at AS "acceptedAt"
            FROM user_invites
            WHERE invite_token_hash = $1
            FOR UPDATE`,
      [tokenHash],
    );
    if (inviteResult.rows.length === 0) {
      await client.query("ROLLBACK");
      return res.status(404).json({
        success: false,
        message: "Invite not found",
      });
    }
    const invite = inviteResult.rows[0];
    if (invite.acceptedAt) {
      await client.query("ROLLBACK");
      return res.status(400).json({
        success: false,
        message: "Invite has already been accepted",
      });
    }
    if (new Date(invite.expiresAt).getTime() < Date.now()) {
      await client.query("ROLLBACK");
      return res.status(400).json({
        success: false,
        message: "Invite has expired",
      });
    }
    const exitingUserResult = await client.query(
      `SELECT
                id
                FROM users
                WHERE LOWER(email) = LOWER($1)`,
      [invite.email],
    );
    if (exitingUserResult.rows.length > 0) {
      await client.query("ROLLBACK");
      return res.status(400).json({
        success: false,
        message: "A user with this email already exists",
      });
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const userResult = await client.query(
      `INSERT INTO users (name, email, password_hash, role)
            VALUES ($1, $2, $3, $4)
            RETURNING id, name, email, role`,
      [name.trim(), invite.email, passwordHash, invite.role],
    );
    await client.query(
      `UPDATE user_invites
            SET accepted_at = NOW()
            WHERE id = $1`,
      [invite.id],
    );
    await client.query("COMMIT");
    const user = userResult.rows[0];
    const payload: JwtUserPayload = {
      userId: Number(user.id),
      name: user.name,
      email: user.email,
      role: user.role,
    };
    const tokenValue = jwt.sign(payload, JWT_SECRET, {
      expiresIn: JWT_EXPIRES_IN,
    });
    res.cookie("accessToken", tokenValue, getCookieOptions());
    await deleteCacheByPattern("users:list*");
    await deleteCacheByPattern("invites:list*");
    await deleteCacheByPattern("users:analysts");
    return res.status(201).json({
      success: true,
      message: "Registration successful",
      user,
    });
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Registration error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to register by invite",
    });
  } finally {
    client.release();
  }
};
