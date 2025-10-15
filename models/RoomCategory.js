const mongoose = require("mongoose");

const RoomCategorySchema = new mongoose.Schema({
    name: String,
    description: String,
    pricePerNight: Number,
});

module.exports = mongoose.model("RoomCategory", RoomCategorySchema);
