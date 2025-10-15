const mongoose = require("mongoose");

const GuestSchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: String,
});

module.exports = mongoose.model("Guest", GuestSchema);
