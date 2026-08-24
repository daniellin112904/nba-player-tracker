const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/auth");
const playerRoutes = require("./routes/players");
const savedPlayerRoutes = require("./routes/savedPlayers");

const app = express();
app.use(cors());
app.use(express.json()); // parse JSON request bodies

// routes
app.use("/auth", authRoutes);
app.use("/players", playerRoutes);
app.use("/saved", savedPlayerRoutes);

app.get("/", (req, res) => {
  res.json({ message: "NBA Tracker API running" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
