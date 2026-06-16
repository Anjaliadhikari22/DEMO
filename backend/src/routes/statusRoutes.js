const express = require("express");

const {
  getHealth,
  getTestConnection
} = require("../controllers/statusController");

const router = express.Router();

router.get("/health", getHealth);
router.get("/test", getTestConnection);

module.exports = router;
