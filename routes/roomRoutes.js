const express = require("express");
const router = express.Router();
const roomController = require("../controllers/roomController");

router.get("/", roomController.listRooms);
router.get("/new", roomController.roomForm);
router.post("/", roomController.createRoom);
router.get("/:id", roomController.viewRoom);
router.get("/:id/edit", roomController.editRoomForm);
router.put("/:id", roomController.updateRoom);

module.exports = router;
