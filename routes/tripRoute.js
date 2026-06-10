const express = require("express");
const router = express.Router();
const {createTrip,searchTrips,getTripById,deleteTrip,getAllTrips,getSeatsByTripId} = require("../controllers/tripController");
const {  auth,isAdmin} = require("../middleware/authMiddleware");


router.post("/createtrip", auth, isAdmin, createTrip);
router.get("/search", searchTrips);
router.get("/getall",getAllTrips)
router.get("/onetrip/:id", getTripById);
router.delete("/delete/:id", auth, isAdmin, deleteTrip);

module.exports = router;