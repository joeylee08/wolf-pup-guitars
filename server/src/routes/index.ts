import { Router } from "express";
import usersRouter from "./users.ts";

const router = Router();

// Health check
router.get("/health", (req, res) => res.json({ status: "ok" }));

// Resource routes
router.use("/users", usersRouter);

export default router;
