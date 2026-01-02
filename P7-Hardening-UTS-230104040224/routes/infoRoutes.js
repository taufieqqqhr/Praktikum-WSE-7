const express = require("express");
const router = express.Router();

router.get("/info", (req, res) => {
  res.status(200).json({
    service: "Employees API",
    version: "1.0.0"
  });
});

router.get("/health", (req, res) => {
  res.status(200).json({
    status: "UP",
    uptime: process.uptime()
  });
});

// ⬇️ INI YANG PENTING
router.get("/info/error", (req, res, next) => {
  const error = new Error("Simulated server error");
  error.status = 500;
  next(error); // ⬅️ WAJIB
});

module.exports = router;
