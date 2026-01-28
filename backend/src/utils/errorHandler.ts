import type { Response } from "express";

export class AppError extends Error {
  constructor(public message: string, public code: string, public statusCode: number = 400) {
    super(message);
  }
}

export const handlePrismaError = (res: Response, error: any) => {
  if (error instanceof AppError) {
    return res.status(error.statusCode).json({ error: error.message });
  }

  switch (error.code) {
    case "P2002":
      return res.status(409).json({ error: "Duplicate record for this date" });
    case "P2003":
      return res.status(404).json({ error: "Related Store or Product not found." });
    default:
      console.error("Database Error:", error);
      return res.status(500).json({ error: "Internal server error " });
  }
};