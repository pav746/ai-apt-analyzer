const { spawn } = require("child_process");

exports.analyzeText = (text) => {
  return new Promise((resolve, reject) => {
    const python = spawn("python", ["../ai-engine/classifier.py", text]);

    python.stdout.on("data", (data) => {
      resolve(JSON.parse(data.toString()));
    });

    python.stderr.on("data", (err) => {
      reject(err.toString());
    });
  });
};