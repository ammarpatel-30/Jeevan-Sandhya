const express = require("express");
const path = require("path");
const mysql = require("mysql2");
const app = express();
const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "ammar",   // 👈 replace with your MySQL root password
  database: "old_age_home"
});

// Connect DB
db.connect(err => {
  if (err) throw err;
  console.log("✅ Connected to MySQL Database");
});

// Routes
app.get("/residents", (req, res) => {
  db.query("SELECT * FROM residents", (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

app.get("/staff", (req, res) => {
  db.query("SELECT * FROM staff", (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

app.get("/services", (req, res) => {
  db.query("SELECT * FROM services", (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

// Contact form
app.post("/contact", (req, res) => {
  const { name, email, message } = req.body;
  console.log("Contact form submitted:", name, email, message);
  res.send("Thank you! We will get back to you soon.");
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Jeevan Sandhya - Old Age Care Center server running at http://localhost:${PORT}`);
});