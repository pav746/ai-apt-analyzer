const express = require("express");
const router = express.Router();

const { analyzeReport, getReports } = require("../controllers/reportController");

router.post("/", analyzeReport);
router.get("/", getReports);

module.exports = router;