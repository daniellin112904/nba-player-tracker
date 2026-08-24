const express = require("express");
const router = express.Router();
const prisma = require("../prismaClient");
const auth = require("../middleware/auth");

router.get("/", auth, async (req, res) => {
  try {
    // include full player data so frontend doesn't need a second request
    const saved = await prisma.savedPlayer.findMany({
      where: { userId: req.user.userId },
      include: { player: true },
    });
    res.json(saved);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch saved players" });
  }
});

router.post("/", auth, async (req, res) => {
  const { playerId } = req.body;
  try {
    // don't let users save the same player twice
    const existing = await prisma.savedPlayer.findFirst({
      where: { userId: req.user.userId, playerId: parseInt(playerId) },
    });
    if (existing) return res.status(400).json({ error: "Player already saved" });

    const saved = await prisma.savedPlayer.create({
      data: { userId: req.user.userId, playerId: parseInt(playerId) },
      include: { player: true },
    });
    res.json(saved);
  } catch (err) {
    res.status(500).json({ error: "Failed to save player" });
  }
});

router.patch("/:id", auth, async (req, res) => {
  const { notes } = req.body;
  try {
    // make sure this saved player belongs to the logged in user
    const saved = await prisma.savedPlayer.findUnique({
      where: { id: parseInt(req.params.id) },
    });
    if (!saved || saved.userId !== req.user.userId) {
      return res.status(403).json({ error: "Not authorized" });
    }

    const updated = await prisma.savedPlayer.update({
      where: { id: parseInt(req.params.id) },
      data: { notes },
      include: { player: true },
    });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: "Failed to update notes" });
  }
});

router.delete("/:id", auth, async (req, res) => {
  try {
    // same ownership check before deleting
    const saved = await prisma.savedPlayer.findUnique({
      where: { id: parseInt(req.params.id) },
    });
    if (!saved || saved.userId !== req.user.userId) {
      return res.status(403).json({ error: "Not authorized" });
    }

    await prisma.savedPlayer.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ message: "Player removed" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete saved player" });
  }
});

module.exports = router;
