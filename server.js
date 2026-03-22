const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Rakshak = require("./models/Rakshak");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/stree_raksha")
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

app.get("/", (req, res) => {
  res.send("API running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});

const User = require("./models/User");

app.post("/register", async (req, res) => {
  try {
    const { name, email, password, contacts } = req.body;

    const user = new User({
      name,
      email,
      password,
      contacts
    });

    await user.save();

    res.json({ message: "User registered successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email, password });

    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    res.json({ message: "Login successful", user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const SOS = require("./models/SOS");

app.post("/sos", async (req, res) => {
  try {
    const { userId, lat, lng } = req.body;

    const sos = new SOS({ userId, lat, lng });
    await sos.save();

    res.json({ message: "SOS saved" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/sos/:userId", async (req, res) => {
  try {
    const data = await SOS.find({ userId: req.params.userId });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/rakshak", async (req, res) => {
  try {
    const { name, phone, lat, lng } = req.body;

    const r = new Rakshak({ name, phone, lat, lng });
    await r.save();

    res.json({ message: "Rakshak added" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/rakshak", async (req, res) => {
  try {
    const data = await Rakshak.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});