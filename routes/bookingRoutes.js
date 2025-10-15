const express = require("express");
const router = express.Router();
const bookingController = require("../controllers/bookingController");

router.get("/", bookingController.listBookings);
router.get("/new", bookingController.bookingForm);
router.post("/", bookingController.createBooking);
router.get("/:id", bookingController.viewBooking);
router.get("/:id/edit", bookingController.editBookingForm);
router.put("/:id", bookingController.updateBooking);

module.exports = router;
