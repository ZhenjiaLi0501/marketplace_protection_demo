import { Response } from "express";
import { pool } from "../config/db";
import { AuthRequest } from "../middleware/authmiddleware";
import { submitCaseToMarketplace } from "../integrations/markplace_service";

async function createMarketplaceActivity(params: {
  caseId: number;
  actionType: string;
  message: string;
  actorUserId?: number | null;
  actorName?: string | null;
  oldValue?: string | null;
  newValue?: string | null;
}) {
  await pool.query(
    `INSERT INTO case_activities(
            case_id,
            action_type,
            message,
            actor_user_id,
            actor_name,
            old_value,
            new_value)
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
export const submiteCaseTomarketplace = async (
  req: AuthRequest,
  res: Response,
) => {
  try {
    const { caseId } = req.params;
    const caseResult = await pool.query(
      `SELECT
                id,
                title,
                marketplace,
                description,
                analyst
                FROM cases
                WHERE id = $1`,
      [caseId],
    );
    if (caseResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Case not found",
      });
    }
    const currentCase = caseResult.rows[0];
    const submissionResult = await submitCaseToMarketplace({
      caseId: Number(currentCase.id),
      title: currentCase.title,
      marketplace: currentCase.marketplace,
      description: currentCase.description,
      analyst: currentCase.analyst,
    });
    await pool.query(
      `UPDATE cases
            SET
                status = $1,
                submitted_at = NOW(),
                updated_at = $2
            WHERE id = $3`,
      ["submitted", "Just now", caseId],
    );
    await createMarketplaceActivity({
      caseId: Number(caseId),
      actionType: "marketplace_submitted",
      message: `Submitted to ${submissionResult.marketplace} via ${submissionResult.protocol}. External report ID: ${submissionResult.externalReportId}`,
      actorUserId: req.user?.userId ? Number(req.user.userId) : null,
      actorName: req.user?.name ?? null,
      newValue: submissionResult.externalReportId,
    });
    return res.json({
      success: true,
      data: submissionResult,
    });
  } catch (error) {
    console.error("submitCaseToMarketplace error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to submit case to marketplace",
    });
  }
};
