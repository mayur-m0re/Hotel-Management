const express = require("express");
const router = express.Router();
const guestController = require("../controllers/guestController");

router.get("/", guestController.listGuests);
router.get("/new", guestController.guestForm);
router.post("/", guestController.createGuest);
router.get("/:id", guestController.viewGuest);
router.get("/:id/edit", guestController.editGuestForm);
router.put("/:id", guestController.updateGuest);

module.exports = router;
