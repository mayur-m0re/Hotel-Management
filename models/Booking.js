const mongoose = require("mongoose");

const BookingSchema = new mongoose.Schema({
    guestId: { type: mongoose.Schema.Types.ObjectId, ref: "Guest" },
    roomId: { type: mongoose.Schema.Types.ObjectId, ref: "Room" },
    checkIn: Date,
    checkOut: Date,
    status: { type: String, enum: ["booked", "checked-in", "checked-out", "cancelled"], default: "booked" },
});

module.exports = mongoose.model("Booking", BookingSchema);
