const express = require("express");
const router = express.Router();

router.post("/", (req, res) => {
  res.json({ message: "Booking API placeholder" });
});

module.exports = router;
