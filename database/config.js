const { Sequelize } = require('sequelize');
require('dotenv').config();
// Option 3: Passing parameters separately (other dialects)
const sequelize = new Sequelize(
     process.env.DatabaseName || 'busDb',
     process.env.DatabaseUser || 'root',
     process.env.DatabasePassword || 'dolijha93', {
     host: process.env.DatabaseHost || 'localhost',
     dialect:process.env.DatabaseDialect || 'mysql', // Choose the appropriate dialect (e.g., 'mysql', 'postgres', 'sqlite', etc.),
     logging: false, // Disable logging; default: console.log
});
try {
   sequelize.authenticate();
  console.log('Connection has been established successfully.');
} catch (error) {
  console.error('Unable to connect to the database:', error);
}
sequelize.sync();
console.log("Tables synced.");
module.exports = sequelize;