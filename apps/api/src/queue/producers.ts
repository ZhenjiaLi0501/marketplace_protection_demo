import { inviteQueue, caseQueue } from "./queues";
import type {
  InviteCreatedJob,
  CaseAssignedJob,
  CaseStatusChangedJob,
} from "./job-types";

export async function enqueueInviteCreatedJob(payload: InviteCreatedJob) {
  await inviteQueue.add("invite-created", payload, {
    attempts: 3,
    backoff: {
      type: "exponential",
      delay: 1000,
    },
    removeOnComplete: 50,
    removeOnFail: 100,
  });
}

export async function enqueueCaseAssignedJob(payload: CaseAssignedJob) {
  await caseQueue.add("case-assigned", payload, {
    attempts: 3,
    backoff: {
      type: "exponential",
      delay: 1000,
    },
    removeOnComplete: 50,
    removeOnFail: 100,
  });
}
export async function enqueueCaseStatusChangedJob(
  payload: CaseStatusChangedJob,
) {
  await caseQueue.add("case-status-changed", payload, {
    attempts: 3,
    backoff: {
      type: "exponential",
      delay: 1000,
    },
    removeOnComplete: 50,
    removeOnFail: 100,
  });
}
