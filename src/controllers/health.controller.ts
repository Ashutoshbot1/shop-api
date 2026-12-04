import type { Request, Response } from "express";
import { pool } from "../config/db.js";

export const healthCheck = (_req: Request, res: Response) => {
  res.status(200).send({
    status: "ok",
    message: "Api is healthy!",
  });
};

export const redinessCheck = async (_req: Request, res: Response) => {
  try {
    await pool.query("SELECT 1");
    res.status(200).send({
      status: "Ready",
    });
  } catch {
    res.status(503).send({
      status: "Not ready",
    });
  }
};
