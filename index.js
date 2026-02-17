require('dotenv').config();
const express = require("express");
const db = require("./db");

const app = express();
app.use(express.json());

app.listen(process.env.PORT, () => {
    console.log("Server running on port " + process.env.PORT);
});

app.post("/tasks", (req, res) => {
  const { title } = req.body;

  const sql = "INSERT INTO tasks (title) VALUES (?)";

  db.query(sql, [title], (err, result) => {
    if (err) return res.status(500).json(err);

    res.status(201).json({
      id: result.insertId,
      title,
      status: "todo"
    });
  });
});

app.get("/tasks", (req, res) => {
  db.query("SELECT * FROM tasks", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

app.get("/tasks/status/:status", (req, res) => {
  const { status } = req.params;

  db.query(
    "SELECT * FROM tasks WHERE status = ?",
    [status],
    (err, results) => {
      if (err) return res.status(500).json(err);
      res.json(results);
    }
  );
});

app.put("/tasks/:id", (req, res) => {
  const { id } = req.params;
  const { title } = req.body;

  db.query(
    "UPDATE tasks SET title = ? WHERE id = ?",
    [title, id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Task not found" });
      }

      res.json({ message: "Task updated" });
    }
  );
});

app.patch("/tasks/:id/status", (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  db.query(
    "UPDATE tasks SET status = ? WHERE id = ?",
    [status, id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Task not found" });
      }

      res.json({ message: "Status updated" });
    }
  );
});

app.delete("/tasks/:id", (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM tasks WHERE id = ?",
    [id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Task not found" });
      }

      res.json({ message: "Task deleted" });
    }
  );
});
