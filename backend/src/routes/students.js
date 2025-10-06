import express from "express";
import prisma from "../prismaClient.js";
import { authMiddleware } from "./auth.js";

const router = express.Router();

// Get all students
router.get("/", authMiddleware, async (req, res) => {
  try {
    const students = await prisma.student.findMany();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch students" });
  }
});

// Get student by ID
router.get("/:id", authMiddleware, async (req, res) => {
  const { id } = req.params;
  try {
    const student = await prisma.student.findUnique({ where: { id: parseInt(id) } });
    if (!student) return res.status(404).json({ error: "Student not found" });
    res.json(student);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch student" });
  }
});

// Add student
router.post("/", authMiddleware, async (req, res) => {
  try {
    const student = await prisma.student.create({ data: req.body });
    res.status(201).json(student);
  } catch (err) {
    res.status(500).json({ error: "Failed to create student" });
  }
});

// Update student
router.put("/:id", authMiddleware, async (req, res) => {
  const { id } = req.params;
  try {
    const student = await prisma.student.update({ where: { id: parseInt(id) }, data: req.body });
    res.json(student);
  } catch (err) {
    res.status(500).json({ error: "Failed to update student" });
  }
});

// Delete student
router.delete("/:id", authMiddleware, async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.student.delete({ where: { id: parseInt(id) } });
    res.json({ message: "Student deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete student" });
  }
});

export default router;

