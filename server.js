const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// Replace with your real MongoDB URI
mongoose.connect("mongodb+srv://prachiv1611_db_user:fZ2fyunY8ovILTFB@cluster0.18olh1e.mongodb.net")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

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

app.listen(5000, () => console.log("Server running on port 5000"));
