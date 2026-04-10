const router = require("express").Router();
const db = require("../db");

router.get("/", (req, res) => {
  db.query("SELECT * FROM stores", (err, data) => {
    res.json(data);
  });
});

module.exports = router;