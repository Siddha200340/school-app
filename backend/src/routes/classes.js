import express from "express";
import prisma from "../prismaClient.js";
import { authMiddleware } from "./auth.js";

const router = express.Router();

// Get all classes
router.get("/", authMiddleware, async (req, res) => {
  const classes = await prisma.class.findMany({ include: { teacher: true, students: true } });
  res.json(classes);
});

// Get class by ID
router.get("/:id", authMiddleware, async (req, res) => {
  const classObj = await prisma.class.findUnique({ where: { id: parseInt(req.params.id) }, include: { teacher: true, students: true } });
  if (!classObj) return res.status(404).json({ error: "Class not found" });
  res.json(classObj);
});

// Add class
router.post("/", authMiddleware, async (req, res) => {
  const newClass = await prisma.class.create({ data: req.body });
  res.status(201).json(newClass);
});

// Update class
router.put("/:id", authMiddleware, async (req, res) => {
  const updatedClass = await prisma.class.update({ where: { id: parseInt(req.params.id) }, data: req.body });
  res.json(updatedClass);
});

// Delete class
router.delete("/:id", authMiddleware, async (req, res) => {
  await prisma.class.delete({ where: { id: parseInt(req.params.id) } });
  res.json({ message: "Class deleted successfully" });
});

export default router;

