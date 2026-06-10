const express = require("express");

const router = express.Router();

const {
  bookSeats,
  getMyBookings,
  cancelBooking,
} = require("../controllers/reservationController");

const {
  auth,
} = require("../middleware/authMiddleware");

router.post("/book",auth,bookSeats);

router.get( "/my-bookings", auth,getMyBookings);

router.patch("/:id/cancel",auth,cancelBooking);

module.exports = router;