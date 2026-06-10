const Seat = require("../models/seat");
const Bus = require("../models/bus");
const Trip = require("../models/trip");
const Reservation = require("../models/reservation");
//get seat by bus id
const getSeatsByBusId = async (req, res) => {
  try {
    const bus = await Bus.findByPk(req.params.busId);
     if (!bus) {
      return res.status(404).json({
        success: false,
        message: "Bus not found",
      });
    }
   const seats = await Seat.findAll({
      where: { busId: req.params.busId,},
      order: [["seatNumber", "ASC"]],
    });
return res.status(200).json({
      success: true,
      count: seats.length,
      seats,
    });
} catch (error) {
    console.log(error);
return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const getSeatById = async (req, res) => {
  try {
    const seat = await Seat.findByPk(req.params.id);
 if (!seat) {
      return res.status(404).json({
        success: false,
        message: "Seat not found",
      });
    }
 return res.status(200).json({
      success: true,
      seat,
    });

  } catch (error) {
    console.log(error);
 return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const getSeatsByTripId = async (req, res) => {
  try {
    const trip = await Trip.findByPk(req.params.tripId);
 if (!trip) {
      return res.status(404).json({
        success: false,
        message: "Trip not found",
      });
    }
const seats = await Seat.findAll({
      where: { busId: trip.busId,},
    });
  const reservations = await Reservation.findAll({
      where: {
        tripId: trip.id,
        status: "RESERVED",
      },
    });
 const result = [];
 for (let seat of seats) {
      let status = "AVAILABLE";

      for (let reservation of reservations) {
        if (reservation.seatId === seat.id) {
          status = "BOOKED";
          break;
        }
      } result.push({
        seatId: seat.id,
        seatNumber: seat.seatNumber,
        status,
      });
    }
  return res.status(200).json({
      success: true,
      seats: result,
    });
} catch (error) {
    console.log(error);
  return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  getSeatsByBusId,
  getSeatById,
  getSeatsByTripId,
};