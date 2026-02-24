const express = require("express");
const reportRoutes = require("./routes/reportRoutes");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("AI VAPT Analyzer Backend Running 🚀");
});

app.use("/api/reports", reportRoutes);

module.exports = app;