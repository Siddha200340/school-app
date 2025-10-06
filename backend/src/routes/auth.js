import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import prisma from "../prismaClient.js";

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "demo_secret";

// --- Ensure admin exists on backend start ---
async function ensureAdmin() {
  try {
    const admin = await prisma.user.findUnique({ where: { username: 'admin' } });
    if (!admin) {
      const hashed = await bcrypt.hash('admin123', 10);
      await prisma.user.create({ data: { username: 'admin', password: hashed } });
      console.log("Admin user created!");
    } else {
      console.log("Admin user already exists");
    }
  } catch (err) {
    console.error("Error in ensureAdmin:", err);
  }
}
ensureAdmin(); // call immediately

// --- Register new admin (optional) ---
router.post("/register", async (req, res) => {
  const { username, password, role } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({ data: { username, password: hashed, role } });
  res.json(user);
});

// --- Login ---
router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = await prisma.user.findUnique({ where: { username } });
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ message: "Invalid credentials" });

  const token = jwt.sign({ id: user.id, username: user.username, role: user.role }, JWT_SECRET, { expiresIn: "8h" });
  res.json({ token, role: user.role });
});

// --- Auth middleware ---
export function authMiddleware(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ message: "Missing token" });
  const token = auth.split(" ")[1];
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
}

export default router;

