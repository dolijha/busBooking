const Reservation = require("../models/reservation");
const Trip = require("../models/trip");
const Seat = require("../models/seat");
const Bus = require("../models/bus");

const bookSeats = async (req, res) => {
  try {
    const { tripId, seatNumbers } = req.body;
if (!tripId || !seatNumbers || !Array.isArray(seatNumbers) ||seatNumbers.length === 0) {
      return res.status(400).json({
        success: false,
        message: "TripId and seatNumbers are required",
      });
    }
//     for (let i = 0; i < seatNumbers.length; i++) {
//    for (let j = i + 1; j < seatNumbers.length; j++) {
//     if (seatNumbers[i] === seatNumbers[j]) {
//       return res.status(400).json({
//         success: false,
//         message: "Duplicate seat numbers are not allowed",
//       });
//     }
//   }
// }//duplicate seats are not allowed.
 if (new Set(seatNumbers).size !== seatNumbers.length) {
      return res.status(400).json({
        success: false,
        message: "Duplicate seat numbers are not allowed",
      });
    }
  const trip = await Trip.findByPk(tripId, {
      include: Bus,
    });
 if (!trip) {
      return res.status(404).json({
        success: false,
        message: "Trip not found",
      });
    }
const seats = await Seat.findAll({
      where: {
        busId: trip.busId,
      },
    });
const seatMap = {};
for (const seat of seats) {
  seatMap[seat.seatNumber] = seat.id;
}
 const reservations = [];
 for (const seatNumber of seatNumbers) {
      const seatId = seatMap[seatNumber];
  if (!seatId) {
        return res.status(400).json({
          success: false,
          message: `seat ${seatNumber} does not exist`,
        });
      }
  const alreadyBooked = await Reservation.findOne({
     where: {
          tripId,
          seatId,
          status: "RESERVED",
        },
      });
  if (alreadyBooked) {
        return res.status(400).json({
          success: false,
          message: `Seat ${seatNumber} is already booked`,
        });
      }
 const reservation = await Reservation.create({
        userId: req.user.id,
        tripId,
        seatId,
        status: "RESERVED",
      });
  reservations.push(reservation);
    }
 return res.status(201).json({
      success: true,
      message: "Seats booked successfully",
      busName: trip.Bus.busName,
      bookedSeats: seatNumbers,
      reservations,
    });
} catch (error) {
    console.log(error);
  return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const getMyBookings = async (req, res) => {
  try {
 const reservations = await Reservation.findAll({
      where: {
        userId: req.user.id,
        status: "RESERVED",
      },
    });
const bookingData = [];
for (const reservation of reservations) {
const trip = await Trip.findByPk(reservation.tripId);
const bus = await Bus.findByPk(trip.busId);
const seat = await Seat.findByPk(reservation.seatId);

      bookingData.push({
        reservationId: reservation.id,
        status: reservation.status,
       trip: {
          id: trip.id,
          journeyDate: trip.journeyDate,
          departureTime: trip.departureTime,
        },
      bus: {
          busName: bus.busName,
        },
   seat: {
          seatNumber: seat.seatNumber,
        },
      });
    }
 return res.status(200).json({
      success: true,
      count: bookingData.length,
      reservations: bookingData,
    });

  } catch (error) {
    console.log(error);
  return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
// const getMyBookings = async (req, res) => {
//   try {
//     const reservations = await Reservation.findAll({
//       where: {
//         userId: req.user.id,
//         status: "RESERVED",
//       },
//       include: [
//         {
//           model: Trip,
//           attributes: ["journeyDate", "departureTime"],
//           include: [
//             {
//               model: Bus,
//               attributes: ["busName"],
//             },
//           ],
//         },
//         {
//           model: Seat,
//           attributes: ["seatNumber"],
//         },
//       ],
//     });

//     return res.status(200).json({
//       success: true,
//       count: reservations.length,
//       reservations,
//     });

//   } catch (error) {
//     console.log(error);
//   return res.status(500).json({
//       success: false,
//       message: "Internal Server Error",
//     });
//   }
// };

const cancelBooking = async (req, res) => {
  try {
    const reservation = await Reservation.findByPk( req.params.id);
   if (!reservation) {
      return res.status(404).json({
        success: false,
        message: "Reservation not found",
      });
    }
  if (reservation.userId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }
   if (reservation.status === "CANCELLED") {
      return res.status(400).json({
        success: false,
        message: "Booking already cancelled",
      });
    }
   reservation.status = "CANCELLED";
   await reservation.save();
  return res.status(200).json({
      success: true,
      message: "Booking cancelled successfully",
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
  bookSeats,
  getMyBookings,
  cancelBooking,
};