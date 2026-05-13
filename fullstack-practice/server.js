// server.js
import express from "express";
import sqlite3 from "sqlite3";
import { open } from "sqlite";

const app = express();
const PORT = 3000;
const DB_FILE = "database.db";

app.use(express.json());

// Module-scope variable. Opened once. Reused forever.
let db;

async function startServer() {
  db = await open({
    filename: DB_FILE,
    driver: sqlite3.Database,
  });

  app.get("/", (req, res) => {
    res.send("Server is running");
  });


  app.post('/api/tickets', async (req, res) => {
    try {
      const { title, status } = req.body;
  
      if (!title)  return res.status(400).json({ error: "title required" });
      if (!status) return res.status(400).json({ error: "status required" });
  
      const result = await db.run('INSERT INTO tickets  (title, status) VALUES (?,?)', [title,status])

      const newTicket = await db.get('SELECT * FROM tickets WHERE id = ?', [result.lastID])
  
      res.status(201).json(newTicket);
    } catch (err) {
      console.error("POST /api/tickets failed:", err);
      res.status(500).json({ error: "Failed to create ticket" });
    }
  });


  app.get("/api/tickets", async (req, res) => {

    try {

      const status = req.query.status
      let rows
      if(status){
        rows = await db.all('SELECT * FROM tickets WHERE status = ?', [status])
      } else{
        rows = await db.all('SELECT * FROM tickets')
      }

      res.json(rows)
    } catch (err) {
      console.error("GET /api/tickets failed:", err);
      res.status(500).json({ error: "Failed to fetch tickets" });
    }
  });

app.get('/api/tickets/:id', async  (req,res) =>{
  try {
    const {id} = req.params

    const ticket = await db.get('SELECT * FROM tickets WHERE id = ?', [id])
    
    if(!ticket){
      return res.status(404).json({error: 'Ticket not found'})
    }

    res.json(ticket)

  } catch (err) {
    console.error("GET /api/tickets/:id failed", err)
    res.status(500).json({error: 'Failed to fetch id'})

  }


})
  app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer();