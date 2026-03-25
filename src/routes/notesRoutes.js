import express from "express";
import { createNote, getNotes } from "../controllers/notesController.js";

const router = express.Router();

router.post("/", createNote);
router.get("/:patient_id", getNotes);

export default router;