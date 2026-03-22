const mongoose = require("mongoose");

const sosSchema = new mongoose.Schema({
  userId: String,
  lat: Number,
  lng: Number,
  time: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("SOS", sosSchema);