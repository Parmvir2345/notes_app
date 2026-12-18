import express from "express";
import { prisma } from "../lib/prisma.js";

const router = express.Router();

// GET: Fetch all notes
router.get("/", async (req, res) => {
  try {
    const notes = await prisma.note.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    res.status(200).json(notes);
  } catch (error) {
    console.error("Fetch notes error:", error);
    res.status(500).json({ error: "Failed to fetch notes" });
  }
});

// GET: Fetch a single note
router.get("/:id", async (req, res) => {
  try {
    const note = await prisma.note.findUnique({
      where: { id: req.params.id },
    });

    if (!note) {
      return res.status(404).json({ error: "Note not found" });
    }

    res.status(200).json(note);
  } catch (error) {
    console.error("Fetch note error:", error);
    res.status(500).json({ error: "Failed to fetch note" });
  }
});

// POST: Create a note
router.post("/", async (req, res) => {
  try {
    const { title, content } = req.body;

    if (
      typeof title !== "string" ||
      typeof content !== "string" ||
      !title.trim() ||
      !content.trim()
    ) {
      return res.status(400).json({
        error: "Title and content are required",
      });
    }

    if (title.trim().length > 200) {
      return res.status(400).json({
        error: "Title cannot exceed 200 characters",
      });
    }

    const note = await prisma.note.create({
      data: {
        title: title.trim(),
        content: content.trim(),
      },
    });

    res.status(201).json(note);
  } catch (error) {
    console.error("Create note error:", error);
    res.status(500).json({ error: "Failed to create note" });
  }
});

// PUT: Update a note
router.put("/:id", async (req, res) => {
  try {
    const { title, content } = req.body;

    if (
      typeof title !== "string" ||
      typeof content !== "string" ||
      !title.trim() ||
      !content.trim()
    ) {
      return res.status(400).json({
        error: "Title and content are required",
      });
    }

    if (title.trim().length > 200) {
      return res.status(400).json({
        error: "Title cannot exceed 200 characters",
      });
    }

    const note = await prisma.note.update({
      where: { id: req.params.id },
      data: {
        title: title.trim(),
        content: content.trim(),
      },
    });

    res.status(200).json(note);
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Note not found" });
    }

    console.error("Update note error:", error);
    res.status(500).json({ error: "Failed to update note" });
  }
});

// DELETE: Delete a note
router.delete("/:id", async (req, res) => {
  try {
    await prisma.note.delete({
      where: { id: req.params.id },
    });

    res.status(204).send();
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Note not found" });
    }

    console.error("Delete note error:", error);
    res.status(500).json({ error: "Failed to delete note" });
  }
});

export default router;