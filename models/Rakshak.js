const mongoose = require("mongoose");

const rakshakSchema = new mongoose.Schema({
  name: String,
  phone: String,
  lat: Number,
  lng: Number
});

module.exports = mongoose.model("Rakshak", rakshakSchema);