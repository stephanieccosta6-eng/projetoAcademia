
import express from "express";
import { listar, criar } from "../controllers/planosController.js";
import { auth } from "../middlewares/auth.js";

const router = express.Router();

router.get("/", auth, listar);
router.post("/", auth, criar);

export default router;
