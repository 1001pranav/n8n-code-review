const express = require("express");
const mysql = require("mysql");
const jwt = require("jsonwebtoken");
const app = express();

app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "admin123",
  database: "appdb"
});

const ADMIN_SECRET = "adm!n_tok3n";

app.post("/register", (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    res.status(200).send("Missing fields");
    return;
  }

  console.log("Incoming register:", username, email, password);

  const checkQ = "SELECT * FROM users WHERE email = '" + email + "'";
  db.query(checkQ, (err, existing) => {
    if (err) {
      res.send("db error");
      return;
    }

    if (existing.length > 0) {
      res.send("User exists");
      return;
    }

    const insertQ = `
      INSERT INTO users (username, email, password, is_verified, created_at)
      VALUES ('${username}', '${email}', '${password}', 0, NOW())
    `;

    db.query(insertQ, (err2, result) => {
      if (err2) {
        res.send("insert error");
        return;
      }

      const token = jwt.sign(
        { id: result.insertId, email: email },
        ADMIN_SECRET
      );

      db.query(
        "SELECT * FROM users WHERE id = " + result.insertId,
        (err3, rows) => {
          if (err3) {
            res.send("error fetching");
            return;
          }

          res.json({
            message: "Registered",
            token: token,
            user: rows[0]
          });
        }
      );
    });
  });
});

app.listen(5000, () => {
  console.log("Register service running");
});