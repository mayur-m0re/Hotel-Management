const Guest = require("../models/Guest");

exports.listGuests = async (req, res) => {
    const guests = await Guest.find();
    console.log(`Guest Details : ${guests}`);
    res.render("guests/list", {
        title: "Guests",
        guests,
        activePage: "guests"
    });
};

exports.guestForm = (req, res) => {
    res.render("guests/form", {
        title: "Guest Form",
        guest: null,
        activePage: "guests"
    });
};

exports.createGuest = async (req, res) => {
    await Guest.create(req.body);
    res.redirect("/guests");
};

exports.editGuestForm = async (req, res) => {
    const guest = await Guest.findById(req.params.id);
    res.render("guests/form", {
        title: "Edit Guest",
        guest,
        activePage: "guests"
    });
};

exports.updateGuest = async (req, res) => {
    await Guest.findByIdAndUpdate(req.params.id, req.body);
    res.redirect("/guests");
};

exports.viewGuest = async (req, res) => {
    const guest = await Guest.findById(req.params.id);
    res.render("guests/details", {
        title: "Guest Details",
        guest,
        activePage: "guests"
    });
};
