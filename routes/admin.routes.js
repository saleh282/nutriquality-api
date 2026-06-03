const express = require("express");
const router = express.Router();
const { getAllAppointments, updateAppointmentStatus } = require("../controllers/admin.controller");
const { protect, adminOnly } = require("../middleware/auth.middleware");

router.get("/appointments", protect, adminOnly, getAllAppointments);
router.put("/appointments/:id", protect, adminOnly, updateAppointmentStatus);

module.exports = router;
