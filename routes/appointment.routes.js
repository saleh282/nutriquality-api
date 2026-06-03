const express = require("express");
const router = express.Router();
const { bookAppointment, getMyAppointments } = require("../controllers/appointment.controller");
const { protect } = require("../middleware/auth.middleware");

router.post("/book", protect, bookAppointment);
router.get("/my-appointments", protect, getMyAppointments);

module.exports = router;
