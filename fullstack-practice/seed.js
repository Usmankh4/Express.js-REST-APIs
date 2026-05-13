import sqlite3 from "sqlite3";
import { open } from "sqlite";

const DB_FILE = "database.db";

const CREATE_TICKETS_TABLE_SQL = `
CREATE TABLE IF NOT EXISTS tickets (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  status TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
`;

const SAMPLE_TICKETS = [
  { title: "Fix login bug", status: "open" },
  { title: "Build tickets API", status: "in_progress" },
  { title: "Review database schema", status: "done" },
];

async function seed() {
  const db = await open({
    filename: DB_FILE,
    driver: sqlite3.Database,
  });

  try {
    await db.exec(CREATE_TICKETS_TABLE_SQL);

    const countRow = await db.get("SELECT COUNT(*) AS count FROM tickets");
    const rowCount = countRow?.count ?? 0;

    if (rowCount === 0) {
      const insertSql = "INSERT INTO tickets (title, status) VALUES (?, ?)";
      for (const ticket of SAMPLE_TICKETS) {
        await db.run(insertSql, [ticket.title, ticket.status]);
      }
      console.log("Seed complete: inserted sample tickets.");
    } else {
      console.log("Seed skipped: tickets table already has data.");
    }
  } finally {
    await db.close();
  }
}

seed().catch((error) => {
  console.error("Seed failed:", error);
  process.exit(1);
});
