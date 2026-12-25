require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
if (!process.env.MONGO_URI) {
  console.error("MONGO_URI is not set. Copy .env.example to .env and fill it in.");
  process.exit(1);
}

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ DB Error:", err));

// Import Sensor model
const Sensor = require('./models/Sensor');

// Routes

// Live data endpoint
app.get("/api/shredder/live", async (req, res) => {
  try {
    const latest = await Sensor.findOne().sort({ timestamp: -1 });
    if (latest) {
      res.json({
        count: latest.count,
        runtimeRemaining: latest.runtimeRemaining,
      });
    } else {
      res.json({ count: 0, runtimeRemaining: 0 });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// History aggregated by date
app.get("/api/shredder/history", async (req, res) => {
  try {
    const history = await Sensor.aggregate([
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$timestamp" } },
          total: { $sum: "$count" },
        }
      },
      { $sort: { _id: -1 } }
    ]);
    res.json(history.map((h) => ({ date: h._id, total: h.total })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Command endpoint for shredder actions
app.post("/api/shredder/command", (req, res) => {
  const { command } = req.body;
  console.log("Command received:", command);
  // TODO: Add command processing logic and database update
  res.json({ message: `Command '${command}' sent to shredder.` });
});

// Start server
const PORT = process.env.PORT || 5002;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
