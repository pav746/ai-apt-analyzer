const Report = require("../models/reportModel");
const { analyzeText } = require("../services/analysisService");

const analyzeReport = async (req, res) => {
  try {
    const { content } = req.body;

    const vulnerabilities = await analyzeText(content);

    const savedReport = await Report.create({
      content,
      vulnerabilities
    });

    res.status(201).json(savedReport);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getReports = async (req, res) => {
  try {
    const reports = await Report.find();
    res.status(200).json(reports);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { analyzeReport, getReports };