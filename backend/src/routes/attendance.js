import express from "express";
import prisma from "../prismaClient.js";
import { authMiddleware } from "./auth.js";

const router = express.Router();

// Get all attendance records
router.get("/", authMiddleware, async (req, res) => {
  const records = await prisma.attendance.findMany({ include: { student: true, class: true } });
  res.json(records);
});

// Get attendance for a student
router.get("/student/:id", authMiddleware, async (req, res) => {
  const studentId = parseInt(req.params.id);
  const records = await prisma.attendance.findMany({ where: { studentId } });
  res.json(records);
});

// Add attendance
router.post("/", authMiddleware, async (req, res) => {
  const record = await prisma.attendance.create({ data: req.body });
  res.status(201).json(record);
});

// Update attendance
router.put("/:id", authMiddleware, async (req, res) => {
  const record = await prisma.attendance.update({ where: { id: parseInt(req.params.id) }, data: req.body });
  res.json(record);
});

// Delete attendance
router.delete("/:id", authMiddleware, async (req, res) => {
  await prisma.attendance.delete({ where: { id: parseInt(req.params.id) } });
  res.json({ message: "Attendance record deleted" });
});

export default router;

