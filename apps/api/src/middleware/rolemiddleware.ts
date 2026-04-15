import { NextFunction, Response } from "express";
import { AuthRequest, AppUserRole } from "./authmiddleware";

export function requireRoles(...allowedRoles: AppUserRole[]) {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: No user information found",
      });
    }
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message:
          "Forbidden: You do not have permission to access this resource",
      });
    }
    next();
  };
}
