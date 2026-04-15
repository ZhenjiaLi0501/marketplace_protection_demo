import { Request, Response } from "express";
import { pool } from "../config/db";
import {
  enqueueCaseAssignedJob,
  enqueueCaseStatusChangedJob,
} from "../queue/producers";
import { deleteCacheByPattern } from "../cache/cache";
import { AuthRequest } from "../middleware/authmiddleware";

async function createCaseActivity(params: {
  caseId: number;
  actionType: string;
  message: string;
  actorUserId?: number | undefined;
  actorName?: string | undefined;
  oldValue?: string | null | undefined;
  newValue?: string | null | undefined;
}) {
  await pool.query(
    `INSERT INTO case_activities(
    case_id,
    action_type,
    message,
    actor_user_id,
    actor_name,
    old_value,
    new_value
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7)`,
    [
      params.caseId,
      params.actionType,
      params.message,
      params.actorUserId ?? null,
      params.actorName ?? null,
      params.oldValue ?? null,
      params.newValue ?? null,
    ],
  );
}

export const getAllCases = async (req: AuthRequest, res: Response) => {
  try {
    const { search, marketplace, status, priority } = req.query;
    let query = `
      SELECT
        id,
        title,
        marketplace,
        status,
        priority,
        analyst,
        updated_at AS "updatedAt",
        created_at AS "createdAt",
        submitted_at AS "submittedAt",
        evidence_count AS "evidenceCount",
        description
      FROM cases
      WHERE 1=1
    `;
    const values: any[] = [];

    let index = 1;
    if (req.user?.role === "analyst") {
      query += ` AND analyst_user_id = $${index}`;
      values.push(req.user.userId);
      index++;
    }
    if (search) {
      query += `
    AND (
      title ILIKE $${index}
      OR CAST(id AS TEXT) ILIKE $${index}
      OR marketplace ILIKE $${index}
      OR analyst ILIKE $${index}
      OR description ILIKE $${index}
    )
  `;
      values.push(`%${search}%`);
      index++;
    }
    if (marketplace) {
      query += ` AND marketplace = $${index}`;
      values.push(marketplace);
      index++;
    }
    if (status) {
      query += ` AND status = $${index}`;
      values.push(status);
      index++;
    }
    if (priority) {
      query += ` AND priority = $${index}`;
      values.push(priority);
      index++;
    }
    query += ` ORDER BY updated_at DESC`;

    const result = await pool.query(query, values);
    res.json({
      success: true,
      data: result.rows,
    });
  } catch (error) {
    console.error("Error fetching cases:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch cases",
    });
  }
};

export const getCaseById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    let query = `
      SELECT
        id,
        title,
        marketplace,
        status,
        priority,
        analyst,
        analyst_user_id AS "analystUserId",
        created_by_user_id AS "createdByUserId",
        updated_at AS "updatedAt",
        created_at AS "createdAt",
        submitted_at AS "submittedAt",
        evidence_count AS "evidenceCount",
        description
      FROM cases
      WHERE id = $1
    `;
    const values: any[] = [id];
    if (req.user?.role === "analyst") {
      query += ` AND analyst_user_id = $2`;
      values.push(req.user.userId);
    }
    const result = await pool.query(query, values);
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Case not found",
      });
    }
    res.json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Error fetching case by id:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch case",
    });
  }
};

export const createCase = async (req: AuthRequest, res: Response) => {
  try {
    const {
      title,
      marketplace,
      status,
      priority,
      analyst,
      updatedAt,
      submittedAt,
      evidenceCount,
      description,
    } = req.body;
    if (!title || !marketplace || !priority) {
      return res.status(400).json({
        success: false,
        message: "title, marketplace, and priority are required",
      });
    }
    const analysName =
      req.user?.role === "analyst" ? req.user.name : analyst || req.user?.name;
    const analystUserId =
      req.user?.role === "analyst" ? req.user.userId : req.user?.userId;
    const result = await pool.query(
      `INSERT INTO cases
      (title, marketplace, status, priority, analyst, analyst_user_id, created_by_user_id, updated_at, submitted_at, evidence_count, description)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
      RETURNING
         id,
          title,
          marketplace,
          status,
          priority,
          analyst,
          analyst_user_id AS "analystUserId",
          created_by_user_id AS "createdByUserId",
          updated_at AS "updatedAt",
          created_at AS "createdAt",
          submitted_at AS "submittedAt",
          evidence_count AS "evidenceCount",
          description`,
      [
        title,
        marketplace,
        status || "Open",
        priority,
        analysName,
        analystUserId,
        req.user?.userId || null,
        updatedAt || "Just now",
        submittedAt || null,
        evidenceCount || 0,
        description || null,
      ],
    );
    await createCaseActivity({
      caseId: result.rows[0].id,
      actionType: "Case created",
      message: "Case created",
      actorUserId: req.user?.userId,
      actorName: req.user?.name,
    });
    await deleteCacheByPattern("cases:list*");
    res.status(201).json({
      success: true,
      message: "Case created successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Error creating case:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create case",
    });
  }
};

export const updateCaseById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const {
      title,
      marketplace,
      status,
      priority,
      analyst,
      updatedAt,
      submittedAt,
      evidenceCount,
      description,
    } = req.body;

    let query = `
      UPDATE cases
      SET
        title = $1,
        marketplace = $2,
        status = $3,
        priority = $4,
        analyst = $5,
        updated_at = $6,
        submitted_at = $7,
        evidence_count = $8,
        description = $9
      WHERE id = $10
    `;

    const values: any[] = [
      title,
      marketplace,
      status,
      priority,
      analyst,
      updatedAt || "Just now",
      submittedAt || null,
      evidenceCount || 0,
      description || null,
      id,
    ];

    if (req.user?.role === "analyst") {
      query += ` AND analyst_user_id = $11`;
      values.push(req.user.userId);
    }

    query += `
      RETURNING
        id,
        title,
        marketplace,
        status,
        priority,
        analyst,
        analyst_user_id AS "analystUserId",
        created_by_user_id AS "createdByUserId",
        updated_at AS "updatedAt",
        created_at AS "createdAt",
        submitted_at AS "submittedAt",
        evidence_count AS "evidenceCount",
        description
    `;

    const result = await pool.query(query, values);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Case not found or not editable",
      });
    }
    await deleteCacheByPattern("dashboard:summary:*");

    res.json({
      success: true,
      message: "Case updated successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("updateCaseById error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update case",
    });
  }
};
export const deleteCaseById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `
      DELETE FROM cases
      WHERE id = $1
      RETURNING id, title
      `,
      [id],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Case not found",
      });
    }
    await deleteCacheByPattern("dashboard:summary:*");

    res.json({
      success: true,
      message: "Case deleted successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("deleteCaseById error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete case",
    });
  }
};

export const assignCaseById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { analystUserId } = req.body;
    if (!analystUserId) {
      return res.status(400).json({
        success: false,
        message: "analystUserId is required",
      });
    }
    const analystResult = await pool.query(
      `
      SELECT id, name FROM users WHERE id = $1 AND role = 'analyst'`,
      [analystUserId],
    );
    if (analystResult.rows.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid analystUserId",
      });
    }
    const analyst = analystResult.rows[0];
    const result = await pool.query(
      `
      UPDATE cases
      SET analyst_user_id = $1, analyst = $2, updated_at = $3
      WHERE id = $4
      RETURNING
        id,
        title,
        marketplace,
        status,
        priority,
        analyst,
        analyst_user_id AS "analystUserId",
        created_by_user_id AS "createdByUserId",
        updated_at AS "updatedAt",
        created_at AS "createdAt",
        submitted_at AS "submittedAt",
        evidence_count AS "evidenceCount",
        description
    `,
      [analyst.id, analyst.name, "Just now", id],
    );
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Case not found",
      });
    }
    await createCaseActivity({
      caseId: Number(id),
      actionType: "Case assigned",
      message: `Case assigned to ${analyst.name}`,
      actorUserId: req.user?.userId,
      actorName: req.user?.name,
      newValue: analyst.name,
    });
    await enqueueCaseAssignedJob({
      caseId: Number(id),
      title: result.rows[0].title,
      analystName: analyst.name,
      assignedByName: req.user?.name || "Unknown",
    });
    await deleteCacheByPattern("dashboard:summary:*");
    res.json({
      success: true,
      message: "Case assigned successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("assignCaseById error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to assign case",
    });
  }
};

export const updateCaseStatusById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowedStatuses = [
      "Open",
      "Under Review",
      "Submitted",
      "Resolved",
      "Rejected",
    ];
    if (!status || !allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status",
      });
    }
    let selectQuery = `SELECT
        id,
        status,
        analyst_user_id AS "analystUserId"
        FROM cases
        WHERE id = $1`;
    const selectValues: any[] = [id];
    if (req.user?.role === "analyst") {
      selectQuery += ` AND analyst_user_id = $2`;
      selectValues.push(req.user.userId);
    }
    const exitingResult = await pool.query(selectQuery, selectValues);
    if (exitingResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Case not found or not editable",
      });
    }
    const existingCase = exitingResult.rows[0];
    const oldStatus = existingCase.status;

    if (oldStatus === status) {
      return res.json({
        success: true,
        message: "Status unchanged",
      });
    }
    let updateQuery = `
      UPDATE cases
      SET
        status = $1,
        updated_at = $2
      WHERE id = $3
      `;
    const updateValues: any[] = [status, "Just now", id];
    if (req.user?.role === "analyst") {
      updateQuery += ` AND analyst_user_id = $4`;
      updateValues.push(req.user.userId);
    }
    updateQuery += `
      RETURNING
        id,
        title,
        marketplace,
        status,
        priority,
        analyst,
        analyst_user_id AS "analystUserId",
        created_by_user_id AS "createdByUserId",
        updated_at AS "updatedAt",
        created_at AS "createdAt",
        submitted_at AS "submittedAt",
        evidence_count AS "evidenceCount",
        description
    `;
    const result = await pool.query(updateQuery, updateValues);
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Case not found or not editable",
      });
    }
    await createCaseActivity({
      caseId: Number(id),
      actionType: "Status changed",
      message: `Status changed from ${oldStatus} to ${status}`,
      actorUserId: req.user?.userId,
      actorName: req.user?.name,
      oldValue: oldStatus,
      newValue: status,
    });
    await enqueueCaseStatusChangedJob({
      caseId: Number(id),
      title: result.rows[0].title,
      oldStatus,
      newStatus: status,
      changedByName: req.user?.name || "Unknown",
    });
    await deleteCacheByPattern("dashboard:summary:*");
    res.json({
      success: true,
      message: "Case status updated successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("updateCaseStatusById error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update case status",
    });
  }
};

export const getCaseActivities = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    let caseCheckQuery = `SELECT id FROM cases WHERE id = $1`;
    const caseCheckValues: any[] = [id];
    if (req.user?.role === "analyst") {
      caseCheckQuery += ` AND analyst_user_id = $2`;
      caseCheckValues.push(req.user.userId);
    }
    const caseCheckResult = await pool.query(caseCheckQuery, caseCheckValues);
    if (caseCheckResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Case not found or not accessible",
      });
    }
    const result = await pool.query(
      `
      SELECT
        id,
        case_id AS "caseId",
        action_type AS "actionType",
        message,
        actor_user_id AS "actorUserId",
        actor_name AS "actorName",
        old_value AS "oldValue",
        new_value AS "newValue",
        created_at AS "createdAt"
      FROM case_activities
      WHERE case_id = $1
      ORDER BY created_at DESC
    `,
      [id],
    );
    res.json({
      success: true,
      data: result.rows,
    });
  } catch (error) {
    console.error("getCaseAvtivities error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch case activities",
    });
  }
};
