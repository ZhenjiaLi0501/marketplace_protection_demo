import { Queue } from "bullmq";
import { redisConnection } from "./redis";

export const inviteQueue = new Queue("inviteQueue", {
  connection: redisConnection,
});

export const caseQueue = new Queue("caseQueue", {
  connection: redisConnection,
});
