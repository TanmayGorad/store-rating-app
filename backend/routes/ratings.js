const router = require("express").Router();
const db = require("../db");

router.post("/", (req, res) => {
  const { user_id, store_id, rating } = req.body;

  db.query(
    "INSERT INTO ratings(user_id,store_id,rating) VALUES(?,?,?)",
    [user_id, store_id, rating],
    () => res.send("Rating submitted")
  );
});

module.exports = router;