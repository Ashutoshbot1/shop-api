import type { Request, Response } from "express";

export const healthCheck = (_req: Request, res: Response) => {
  res.status(200).send({
    status: "ok",
    message: "Api is healthy!",
  });
};
