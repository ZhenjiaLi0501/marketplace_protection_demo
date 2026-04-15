import "dotenv/config";
import { Worker, Job } from "bullmq";
import { redisConnection } from "./redis";
import { pool } from "../config/db";
import { ok } from "node:assert";

async function createSystemActivity(params: {
  caseId: number;
  actionType: string;
  message: string;
  oldValue?: string | null;
  newValue?: string | null;
}) {
  await pool.query(
    `
        INSERT INTO case_activities(
            case_id,
            action_type,
            message,
            actor_user_id,
            actor_name,
            old_value,
            new_value
            )
            VALUES($1, $2, $3, $4, $5, $6, $7)`,
    [
      params.caseId,
      params.actionType,
      params.message,
      null,
      "System Worker",
      params.oldValue ?? null,
      params.newValue ?? null,
    ],
  );
}

const inviteWorker = new Worker(
  "inviteQueue",
  async (job: Job) => {
    if (job.name === "invite-created") {
      const { inviteId, email, role, inviteLink, invitedByName } = job.data;
      console.log(
        `[invite-created] inviteId=${inviteId}, email=${email}, role=${role} invitedBy=${invitedByName}, link=${inviteLink}`,
      );
      return { ok: true };
    }
    return { ignored: true };
  },
  { connection: redisConnection },
);

const caseWorker = new Worker(
  "caseQueue",
  async (job: Job) => {
    if (job.name === "case-assigned") {
      const { caseId, title, analystName, assignedByName } = job.data;
      console.log(
        `[case-assigned] caseId=${caseId}, title=${title}, analystName=${analystName}, assignedBy=${assignedByName}`,
      );
      await createSystemActivity({
        caseId,
        actionType: "assignment_notification",
        message: `Background job processed assignment notification for analyst ${analystName}`,
      });
      return { ok: true };
    }
    if (job.name === "case-status-changed") {
      const { caseId, title, oldStatus, newStatus, changedByName } = job.data;
      console.log(
        `[case-status-changed] caseId=${caseId}, title=${title}, oldStatus=${oldStatus}, newStatus=${newStatus}, changedBy=${changedByName}`,
      );
      await createSystemActivity({
        caseId,
        actionType: "status_workflow_processed",
        message: `Background job processed status change from ${oldStatus} to ${newStatus}`,
        oldValue: oldStatus,
        newValue: newStatus,
      });
      return { ok: true };
    }
    return { ignored: true };
  },
  { connection: redisConnection },
);

inviteWorker.on("completed", (job) => {
  console.log(
    `Invite Worker - Job completed: ${job.id}, result:`,
    job.returnvalue,
  );
});

inviteWorker.on("failed", (job, err) => {
  console.error(`Invite Worker - Job failed: ${job?.id}, error:`, err);
});

caseWorker.on("completed", (job) => {
  console.log(
    `Case Worker - Job completed: ${job.id}, result:`,
    job.returnvalue,
  );
});

caseWorker.on("failed", (job, err) => {
  console.error(`Case Worker - Job failed: ${job?.id}, error:`, err);
});

console.log("BullMQ workers are running...");
