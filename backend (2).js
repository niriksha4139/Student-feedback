// backend.js
console.log("backend.js starting");

const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

/* Middleware */
app.use(cors());
app.use(express.json());

/* MySQL Connection */
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root123",   // change if your password is different
  database: "student_feedback",
  port: 3306
});

/* Connect to Database */
db.connect(function (err) {
  if (err) {
    console.log("❌ Database connection failed");
    console.log(err.message);
    return;
  }
  console.log("✅ Database connected successfully");
});

/* Test Route */
app.get("/", function (req, res) {
  res.send("Student Feedback Backend is running");
});

/* Insert Feedback */
app.post("/feedback", function (req, res) {
  const student_id = req.body.student_id;
  const rating = req.body.rating;
  const comments = req.body.comments;

  if (!student_id || !rating) {
    res.status(400).send("Student ID and Rating are required");
    return;
  }

  const sql =
    "INSERT INTO feedback (student_id, rating, comments, feedback_date) VALUES (?, ?, ?, CURDATE())";

  db.query(sql, [student_id, rating, comments], function (err) {
    if (err) {
      console.log("Insert Error:", err.message);
      res.status(500).send("Failed to submit feedback");
      return;
    }
    res.send("Feedback submitted successfully");
  });
});

/* Fetch All Feedback */
app.get("/feedback", function (req, res) {
  const sql = "SELECT * FROM feedback";

  db.query(sql, function (err, results) {
    if (err) {
      console.log("Fetch Error:", err.message);
      res.status(500).send("Failed to fetch feedback");
      return;
    }
    res.json(results);
  });
});

/* Start Server */
const PORT = 4000;
app.listen(PORT, function () {
  console.log("🚀 Server running on port " + PORT);
});
