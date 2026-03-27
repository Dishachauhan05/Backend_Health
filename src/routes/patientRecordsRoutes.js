import express from "express";
import { uploadRecord, getPatientHistory } from "../controllers/patientRecordsController.js";

import multer from "multer";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });


router.post("/", upload.fields([{ name: "pdf", maxCount: 1 }]), uploadRecord);


router.get("/", getPatientHistory);
router.get("/:patient_id", getPatientHistory);

export default router;
