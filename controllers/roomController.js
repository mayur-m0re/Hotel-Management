const Room = require("../models/Room");
const RoomCategory = require("../models/RoomCategory");

exports.listRooms = async (req, res) => {
    const rooms = await Room.find().populate("categoryId");
    console.log(`Room Data : ${rooms}`);
    res.render("rooms/list", {
        title: "Rooms",
        rooms,
        activePage: "rooms"
    });
};

exports.roomForm = async (req, res) => {
    const categories = await RoomCategory.find();
    res.render("rooms/form", {
        title: "Room Form",
        categories,
        room: null,
        activePage: "rooms"
    });
};

exports.createRoom = async (req, res) => {
    await Room.create(req.body);
    res.redirect("/rooms");
};

exports.editRoomForm = async (req, res) => {
    const room = await Room.findById(req.params.id);
    const categories = await RoomCategory.find();
    res.render("rooms/form", {
        title: "Edit Room",
        room,
        categories,
        activePage: "rooms"
    });
};

exports.updateRoom = async (req, res) => {
    await Room.findByIdAndUpdate(req.params.id, req.body);
    res.redirect("/rooms");
};

exports.viewRoom = async (req, res) => {
    const room = await Room.findById(req.params.id).populate("categoryId");
    res.render("rooms/detail", {
        title: "Room Details",
        room,
        activePage: "rooms"
    });
};
