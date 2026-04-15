import express from "express";
import cors from "cors";
import healthRoutes from "./routes/healthroutes";
import casesRoutes from "./routes/caseroutes";
import authRoutes from "./routes/authroutes";
import dashboardRoutes from "./routes/dashboardroutes";
import userRoutes from "./routes/userroutes";
import inviteRoutes from "./routes/inviteroutes";
import marketplace_Routes from "./routes/marketplace_routes";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import { dot } from "node:test/reporters";

dotenv.config();
const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:3000",
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());

app.use("/api", healthRoutes);
app.use("/api/cases", casesRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/users", userRoutes);
app.use("/api/invites", inviteRoutes);
app.use("/api/marketplace", marketplace_Routes);
export default app;
