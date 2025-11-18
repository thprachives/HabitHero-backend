const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// Replace with your real MongoDB URI
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("Mongo Error:", err));


const habitSchema = new mongoose.Schema({
  userId: String,
  date: String,
  tasks: Object,
  stats: Object,
  streak: Number
});

const Habit = mongoose.model("Habit", habitSchema);

// Save progress
app.post("/save", async (req, res) => {
  const { userId, date, tasks, stats, streak } = req.body;

  const saved = await Habit.findOneAndUpdate(
    { userId, date },
    { tasks, stats, streak },
    { upsert: true, new: true }
  );

  res.json(saved);
});

// Get progress
app.get("/progress/:userId", async (req, res) => {
  const { userId } = req.params;
  const data = await Habit.find({ userId });
  res.json(data);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

