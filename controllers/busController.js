require('dotenv').config();
const Bus = require("../models/bus");
const Seat = require("../models/seat");

//create buses
const createBus = async (req, res) => {
  try {
    const { busName, busNumber, source, destination, totalSeats} = req.body;
    if (!busName||!busNumber ||!source||!destination||!totalSeats) {
        return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }
   const busExit = await Bus.findOne({
      where: { busNumber },
    });
    if (busExit) {
      return res.status(400).json({
        success: false,
        message: "Bus already exists in database with this busNumeber.",
      });
    }
   const bus = await Bus.create({
      busName,
      busNumber,
      source,
      destination,
      totalSeats,
    });
    for (let i = 1; i <= totalSeats; i++) {
    await Seat.create({
    busId: bus.id,
    seatNumber: i,
  });
}
return res.status(201).json({
      success: true,
      message: "Bus created successfully",
      bus,
    });
 } catch (error) {
    console.log(error);
 return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
// get all buses
const getAllBuses = async (req, res) => {
  try {
    const buses = await Bus.findAll();
     return res.status(200).json({
      success: true,
      message: `total buses are ${buses.length}`,
      buses,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
//get bus by id
const getBusById = async (req, res) => {
  try {
    const bus = await Bus.findByPk(req.params.id);
    if (!bus) {
      return res.status(404).json({
        success: false,
        message: "Bus not exits in database with this busId.",
      });
    }
   return res.status(200).json({
      success: true,
      bus,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
//update bus
const updateBus = async (req, res) => {
  try {
    const bus = await Bus.findByPk(req.params.id);
    if (!bus) {
      return res.status(404).json({
        success: false,
        message: "Bus not found in database with this busId.",
      });
    }
if (req.body.busNumber) {
   const existingBus = await Bus.findOne({
    where: { busNumber: req.body.busNumber }
  });
  if (existingBus && existingBus.id !== bus.id) {
    return res.status(400).json({
      success: false,
      message: "Bus number already exists",
    });
  }
}
await bus.update(req.body);
 return res.status(200).json({
      success: true,
      message: "Bus updated successfully",
      bus,
    });
 } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
// delete bus
const deleteBus = async (req, res) => {
  try {
    const bus = await Bus.findByPk(req.params.id);
 if (!bus) {
      return res.status(404).json({
        success: false,
        message: "Bus not found",
      });
    }
await bus.destroy();
return res.status(200).json({
      success: true,
      message: "Bus deleted successfully",
    });
} catch (error) {
  console.log(error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
module.exports={
    createBus,
    getAllBuses,
    getBusById,
    updateBus,
    deleteBus
}