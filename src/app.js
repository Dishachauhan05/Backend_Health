import express from "express";
import cors from "cors";
import notesRoutes from "./routes/notesRoutes.js";

import patientRecordsRoutes from "./routes/patientRecordsRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/notes", notesRoutes);
app.use("/api/records", patientRecordsRoutes);


app.get("/", (req, res) => {
    res.json({ message: "Healthcare Backend API is running successfully!" });
});

export default app;