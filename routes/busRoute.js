const express=require('express');
const { createBus,getAllBuses,getBusById,updateBus,deleteBus } = require("../controllers/busController");
const { auth, isAdmin } = require("../middleware/authMiddleware");
const router = express.Router();

router.post("/createbus",auth,isAdmin,createBus);
router.get("/getbuses",getAllBuses);
router.get("/getbus/:id",getBusById);
router.patch("/updatebus/:id", auth, isAdmin, updateBus);
router.delete("/deletebus/:id", auth, isAdmin, deleteBus);


module.exports=router;