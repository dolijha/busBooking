const Trip = require("../models/trip");
const Bus = require("../models/bus");
const Reservation = require("../models/reservation");
const Seat = require("../models/seat");
//create trip
const createTrip = async (req, res) => {
  try {
    const { busId, journeyDate, departureTime } = req.body;
    if (!busId || !journeyDate || !departureTime) {
      return res.status(400).json({
        success: false,
        message: "all fields are required",
      });
    }
   const bus = await Bus.findByPk(busId);
   if (!bus) {
      return res.status(404).json({
        success: false,
        message: "bus not exits in database with this bus id",
      });
    }
   const trip = await Trip.create({
      busId,
      journeyDate,
      departureTime,
    });
 return res.status(201).json({
      success: true,
      message: "trip created successfully",
    });
 } 
 catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "internal Server Error",
    });
  }
};
//search trip
const searchTrips = async (req, res) => {
  try {
 const { source, destination, date } = req.query;
    if (!source || !destination || !date) {
    return res.status(400).json({
    success: false,
    message: "source, destination ,date are required",
  });
}
const trips = await Trip.findAll({
      where: { journeyDate: date,},
      include: [
        {
          model: Bus,
          where: { source, destination,},
        },
      ],
    });
 if (trips.length === 0) {
  return res.status(404).json({
    success: false,
    message: "No bus is there for this routes and for this date.",
  });
} 
return res.status(200).json({
      success: true,
      count: trips.length,
      trips,
    });
} catch (error) {
    console.log(error);
  return res.status(500).json({
      success: false,
      message: "internal Server Error",
    });
  }
};
const getAllTrips = async (req, res) => {
  try {
    const trips = await Trip.findAll({
      include: Bus,
    });
  return res.status(200).json({
      success: true,
      count: trips.length,
      trips,
    });
  } catch (error) {
    console.log(error);
   return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
const getTripById = async (req, res) => {
  try {
  const trip = await Trip.findByPk(req.params.id, {
      include: Bus,
    });
  if (!trip) {
      return res.status(404).json({
        success: false,
        message: "Trip not found",
      });
    }
 return res.status(200).json({
      success: true,
      trip,
    });
} catch (error) {
   console.log(error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
const deleteTrip = async (req, res) => {
  try {
  const trip = await Trip.findByPk(req.params.id);
  if (!trip) {
      return res.status(404).json({
        success: false,
        message: "Trip not found",
      });
    }
  await trip.destroy();
   return res.status(200).json({
      success: true,
      message: "trip deleted successfully",
    });
 }catch (error) {
 return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};


module.exports = {
  createTrip,
  searchTrips,
  getAllTrips,
  getTripById,
  deleteTrip,
};