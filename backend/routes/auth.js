const router = require("express").Router();
const db = require("../db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

router.post("/signup", async (req, res) => {
  const { name, email, password, address } = req.body;
  const hash = await bcrypt.hash(password, 10);

  db.query(
    "INSERT INTO users(name,email,password,address) VALUES(?,?,?,?)",
    [name, email, hash, address],
    (err) => {
      if (err) return res.send(err);
      res.send("User Registered");
    }
  );
});

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query("SELECT * FROM users WHERE email=?", [email], async (err, data) => {
    if (data.length === 0) return res.send("User not found");

    const valid = await bcrypt.compare(password, data[0].password);
    if (!valid) return res.send("Invalid password");

    const token = jwt.sign({ id: data[0].id }, "secret");
    res.json({ token });
  });
});

module.exports = router;