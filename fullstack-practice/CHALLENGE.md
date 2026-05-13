# Challenge

Build the endpoint:

`GET /api/tickets`

## Goal

Return all rows from the SQLite `tickets` table as JSON.

## Database schema

`tickets`:
- `id`
- `title`
- `status`
- `created_at`

## Requirements

- Use Express
- Use SQLite
- Use the existing `database.db`
- Return all tickets as JSON
- Handle errors with a `500` response
- Keep everything in `server.js` for now
- Do not split into routes/controllers yet

## Questions to answer after you finish

1. Which SQL method did I use: `db.run`, `db.get`, `db.all`, or `db.exec`?
2. Why did I choose that method?
3. Where does the data come from?
4. What does the response shape look like?
5. What error cases did I handle?
6. Did I use `req.body`, `req.params`, or `req.query`? Why or why not?
