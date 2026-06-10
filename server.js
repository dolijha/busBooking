require('dotenv').config();
const express = require('express');

require('./database/config');
const port = process.env.PORT || 3000;

const userRoutes = require("./routes/userRoute");
const busRoutes=require("./routes/busRoute")
const tripRoutes=require("./routes/tripRoute")
const seatRoutes=require("./routes/seatRoutes")
const reservationRoute=require("./routes/reversationRoute");

const app = express();
app.use(express.json());

app.use("/api/user", userRoutes);
app.use("/api/bus",busRoutes);
app.use("/api/trip",tripRoutes);
app.use("/api/seat",seatRoutes);
app.use("/api/reser",reservationRoute)

app.get('/', (req, res) => {
  res.send('Hello World!');
});
app.listen(port, (req,res) => {
  console.log(`Server is running on port ${port}`);
});