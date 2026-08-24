const { PrismaClient } = require("@prisma/client");
// shared prisma instance — import this in routes instead of creating a new one each time
const prisma = new PrismaClient();
module.exports = prisma;
