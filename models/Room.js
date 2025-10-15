const mongoose = require("mongoose");

const RoomSchema = new mongoose.Schema({
    number: { type: String, required: true, unique: true },
    categoryId: { type: mongoose.Schema.Types.ObjectId, ref: "RoomCategory" },
    status: { type: String, enum: ["available", "occupied", "maintenance", "reserved"], default: "available" },
    features: [String],
});

module.exports = mongoose.model("Room", RoomSchema);
