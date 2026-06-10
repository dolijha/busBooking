

const express = require("express");

const {
  getSeatsByBusId,
  getSeatById,
  getSeatsByTripId
} = require("../controllers/seatController");

const router = express.Router();

router.get("/bus/:busId", getSeatsByBusId);

router.get("/:id", getSeatById);
router.get("/trip/:tripId", getSeatsByTripId);
module.exports = router;