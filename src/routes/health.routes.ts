import { Router } from "express";

const healthRouter = Router();

healthRouter.get("/health", (_request, response) => {
  return response.status(200).json({
    status: "online",
    service: "Jheverson AI",
    assistant: "Jordan",
    version: "1.0.0",
    timestamp: new Date().toISOString()
  });
});

export { healthRouter };