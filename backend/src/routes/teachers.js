import express from "express";
import prisma from "../prismaClient.js";
import { authMiddleware } from "./auth.js";

const router = express.Router();

// Get all teachers
router.get("/", authMiddleware, async (req, res) => {
  const teachers = await prisma.teacher.findMany();
  res.json(teachers);
});

// Get teacher by ID
router.get("/:id", authMiddleware, async (req, res) => {
  const teacher = await prisma.teacher.findUnique({ where: { id: parseInt(req.params.id) } });
  if (!teacher) return res.status(404).json({ error: "Teacher not found" });
  res.json(teacher);
});

// Add teacher
router.post("/", authMiddleware, async (req, res) => {
  const teacher = await prisma.teacher.create({ data: req.body });
  res.status(201).json(teacher);
});

// Update teacher
router.put("/:id", authMiddleware, async (req, res) => {
  const teacher = await prisma.teacher.update({ where: { id: parseInt(req.params.id) }, data: req.body });
  res.json(teacher);
});

// Delete teacher
router.delete("/:id", authMiddleware, async (req, res) => {
  await prisma.teacher.delete({ where: { id: parseInt(req.params.id) } });
  res.json({ message: "Teacher deleted successfully" });
});

export default router;

