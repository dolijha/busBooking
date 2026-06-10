const express = require("express");
const { register ,login,sendTestEmail,logout} = require("../controllers/userController");
const { auth, isAdmin } = require("../middleware/authMiddleware");
const router = express.Router();

router.post("/register", register);
router.post("/login",login);
//router.post("/test-email", sendTestEmail);
//router.post("/logout",auth ,logout);

module.exports = router;