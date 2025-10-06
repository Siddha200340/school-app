import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.js";
import studentsRoutes from "./routes/students.js";
import teachersRoutes from "./routes/teachers.js";
import classesRoutes from "./routes/classes.js";
import attendanceRoutes from "./routes/attendance.js";

dotenv.config();
const app = express();

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(bodyParser.json());

app.get("/", (req, res) => res.send("Backend running ✅"));

app.use("/api/auth", authRoutes);
app.use("/api/students", studentsRoutes);
app.use("/api/teachers", teachersRoutes);
app.use("/api/classes", classesRoutes);
app.use("/api/attendance", attendanceRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Backend running at http://localhost:${PORT}`));

