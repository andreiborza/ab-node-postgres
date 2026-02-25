import * as Sentry from "@sentry/node";
import express from "express";
import postgres from "postgres";

const sql = postgres("postgres://app:secret@localhost:5432/appdb");
const app = express();

app.get("/users", async (req, res) => {
  const users = await sql`SELECT * FROM users`;
  res.json(users);
});

app.get("/users/:id", async (req, res) => {
  const [user] = await sql`SELECT * FROM users WHERE id = ${req.params.id}`;
  if (!user) return res.status(404).json({ error: "not found" });
  res.json(user);
});

Sentry.setupExpressErrorHandler(app);

app.listen(3000, () => console.log("listening on http://localhost:3000"));
