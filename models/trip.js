const { DataTypes } = require("sequelize");
const sequelize = require("../database/config");
const Bus = require("./bus");

const Trip = sequelize.define("Trip", {
  journeyDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  departureTime: {
    type: DataTypes.TIME,
    allowNull: false,
  },
});

Bus.hasMany(Trip, {
  foreignKey: "busId",
});

Trip.belongsTo(Bus, {
  foreignKey: "busId",
});

module.exports = Trip;