const { PrismaClient } = require("@prisma/client");
const fs = require("fs");
const csv = require("csv-parser");
const path = require("path");

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding players...");

  const players = [];

  await new Promise((resolve, reject) => {
    fs.createReadStream(path.join(__dirname, "nba_2025.csv"))
      .pipe(csv())
      .on("data", (row) => {
        players.push({
          name: row["Player"],
          age: parseFloat(row["Age"]),
          position: row["Pos"],
          games: parseFloat(row["G"]),
          minutes: parseFloat(row["MP"]),
          per: parseFloat(row["PER"]),
          ts: parseFloat(row["TS%"]),
          usg: parseFloat(row["USG%"]),
          ws: parseFloat(row["WS"]),
          bpm: parseFloat(row["BPM"]),
          vorp: parseFloat(row["VORP"]),
          points: parseFloat(row["PTS"]),
          rebounds: parseFloat(row["TRB"]),
          assists: parseFloat(row["AST"]),
          salary: parseFloat(row["Salary"]),
        });
      })
      .on("end", resolve)
      .on("error", reject);
  });

  await prisma.player.createMany({ data: players });
  console.log(`Seeded ${players.length} players.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => await prisma.$disconnect());
