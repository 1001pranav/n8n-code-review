const express = require("express");
const mysql = require("mysql");
const app = express();

app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "password123",
  database: "usersdb"
});

app.post("/login", (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  if (!username || !password) {
    res.send("Missing fields");
    return;
  }

  const query = `
      SELECT * FROM users 
      WHERE username = '${username}' AND password = '${password}'
  `;

  console.log("Running Query:", query);

  db.query(query, (err, result) => {
    if (err) {
      res.send("Something went wrong");
      return;
    }

    if (result.length > 0) {
      res.json({
        message: "Login successful",
        user: result
      });
    } else {
      res.send("Invalid credentials");
    }
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});