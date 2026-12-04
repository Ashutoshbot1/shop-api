import { Router } from "express";
import {
  healthCheck,
  redinessCheck,
} from "../controllers/health.controller.js";

const router = Router();

router.get("/", healthCheck);
router.get("/check", redinessCheck);

export default router;
