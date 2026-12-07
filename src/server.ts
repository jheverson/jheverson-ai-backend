import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { healthRouter } from "./routes/health.routes.js";

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());

app.get("/", (_request, response) => {
  return response.send("🚀 Jheverson AI Backend Online");
});

app.use(healthRouter);

const port = Number(process.env.PORT) || 3333;

app.listen(port, () => {
  console.log(`Servidor iniciado na porta ${port}`);
});