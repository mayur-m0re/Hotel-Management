const Booking = require("../models/Booking");
const Guest = require("../models/Guest");
const Room = require("../models/Room");

exports.listBookings = async (req, res) => {
    const bookings = await Booking.find()
        .populate("guestId")
        .populate({
            path: "roomId",
            populate: {
                path: "categoryId",
                model: "RoomCategory",
                select: "name pricePerNight"
            },
        });
    console.log(`Booking Details : ${bookings}`);
    res.render("bookings/list", {
        title: "Bookings",
        bookings,
        activePage: "bookings"
    });
};

exports.bookingForm = async (req, res) => {
    const guests = await Guest.find();
    const rooms = await Room.find();
    res.render("bookings/form", {
        title: "Booking Form",
        booking: null,
        guests,
        rooms,
        activePage: "bookings"
    });
};

exports.createBooking = async (req, res) => {
    console.log(`Booking Body : ${JSON.stringify(req.body)}`);
    await Booking.create(req.body);
    res.redirect("/bookings");
};

exports.editBookingForm = async (req, res) => {
    const booking = await Booking.findById(req.params.id);
    const guests = await Guest.find();
    const rooms = await Room.find();
    res.render("bookings/form", {
        title: "Edit Booking",
        booking,
        guests,
        rooms,
        activePage: "bookings"
    });
};

exports.updateBooking = async (req, res) => {
    await Booking.findByIdAndUpdate(req.params.id, req.body);
    res.redirect("/bookings");
};

exports.viewBooking = async (req, res) => {
    const booking = await Booking.findById(req.params.id)
        .populate("guestId")
        .populate({
            path: "roomId",
            populate: {
                path: "categoryId",
                model: "RoomCategory",
                select: "name pricePerNight"
            },
        });
    res.render("bookings/details", {
        title: "Booking Details",
        booking,
        activePage: "bookings"
    });
};
