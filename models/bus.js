const { DataTypes } = require("sequelize");
const sequelize = require("../database/config");

const Bus = sequelize.define("Bus", {
    id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    
  },
    
  busName: {
    type: DataTypes.STRING,
    allowNull: false,
    
  },
busNumber:{
   type:DataTypes.STRING,
   allowNull:false,
   unique:true,
  
} ,
  source: {
    type: DataTypes.STRING,
    allowNull: false,
  
  },
  destination: {
    type: DataTypes.STRING,
    allowNull: false,

  },
  totalSeats: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
});

module.exports = Bus;