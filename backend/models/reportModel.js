const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema({
  content: String,
  vulnerabilities: [
    {
      type: String,
      severity: String
    }
  ],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.models.Report || mongoose.model("Report", reportSchema);