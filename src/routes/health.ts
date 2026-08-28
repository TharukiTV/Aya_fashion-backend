import { Router } from "express";

export const healthRouter = Router();

healthRouter.get("/", (_request, response) => {
  response.json({
    status: "ok",
    service: "maa-fashion-api",
    timestamp: new Date().toISOString(),
  });
});
