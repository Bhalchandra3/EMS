import express from "express";
import cors from "cors";

import healthRoutes from "./routes/health.routes.js";

import { notFoundHandler } from "./middleware/not-found.middleware.js";
import { globalErrorHandler } from "./middleware/error.middleware.js";

const app = express();

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use("/api/health", healthRoutes);

app.use(notFoundHandler);

app.use(globalErrorHandler);

export default app;
