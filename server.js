const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/attendanceDB")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Error:", err));

// Schema
const attendanceSchema = new mongoose.Schema({
  date: {
    type: String,
    required: true,
  },
  attendance: [
    {
      rollNo: Number,
      name: String,
      present: Boolean,
    },
  ],
});

// Model
const Attendance = mongoose.model("Attendance", attendanceSchema);

// Home Route
app.get("/", (req, res) => {
  res.send("🚀 Student Attendance Logger Backend is Running!");
});

// GET All Attendance Records
app.get("/attendance", async (req, res) => {
  try {
    const records = await Attendance.find();
    res.status(200).json(records);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching attendance",
      error: error.message,
    });
  }
});

// POST Attendance
app.post("/attendance", async (req, res) => {
  try {
    const newAttendance = new Attendance(req.body);
    await newAttendance.save();

    res.status(201).json({
      message: "✅ Attendance Saved Successfully!",
      data: newAttendance,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error saving attendance",
      error: error.message,
    });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});