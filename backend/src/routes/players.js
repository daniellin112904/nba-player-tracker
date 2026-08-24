const express = require("express");
const router = express.Router();
const prisma = require("../prismaClient");

router.get("/", async (req, res) => {
  const { search } = req.query;
  try {
    const players = await prisma.player.findMany({
      where: search
        ? { name: { contains: search, mode: "insensitive" } }
        : undefined,
      orderBy: { name: "asc" },
    });
    res.json(players);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch players" });
  }
});

// draft-pool must come before /:id so Express doesn't treat "draft-pool" as an ID
router.get("/draft-pool", async (req, res) => {
  try {
    const players = await prisma.player.findMany({
      where: { games: { gte: 30 } },
    });
    const shuffled = players.sort(() => Math.random() - 0.5).slice(0, 20);
    res.json(shuffled);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch draft pool" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const player = await prisma.player.findUnique({
      where: { id: parseInt(req.params.id) },
    });
    if (!player) return res.status(404).json({ error: "Player not found" });
    res.json(player);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch player" });
  }
});

module.exports = router;
