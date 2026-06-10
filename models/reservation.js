const { DataTypes } = require("sequelize");
const sequelize = require("../database/config");

const User = require("./user");
const Trip = require("./trip");
const Seat = require("./seat");

const Reservation = sequelize.define("Reservation", {
  status: {
    type: DataTypes.ENUM("RESERVED", "CANCELLED"),
    defaultValue: "RESERVED",
  },
});

User.hasMany(Reservation, {
  foreignKey: "userId",
});

Reservation.belongsTo(User, {
  foreignKey: "userId",
});

Trip.hasMany(Reservation, {
  foreignKey: "tripId",
});

Reservation.belongsTo(Trip, {
  foreignKey: "tripId",
});

Seat.hasMany(Reservation, {
  foreignKey: "seatId",
});

Reservation.belongsTo(Seat, {
  foreignKey: "seatId",
});

module.exports = Reservation;