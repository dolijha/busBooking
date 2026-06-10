const { DataTypes } = require("sequelize");
const sequelize = require("../database/config");
const Bus = require("./bus");

const Seat = sequelize.define("Seat",
  {
    seatNumber: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    indexes: [
      {
        unique: true,
        fields: ["busId", "seatNumber"],
      },
    ],
  }
);

Bus.hasMany(Seat, {
  foreignKey: "busId",
  onDelete: "CASCADE",
});

Seat.belongsTo(Bus, {
  foreignKey: "busId",
});

module.exports = Seat;