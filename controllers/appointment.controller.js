const Appointment = require("../models/Appointment");

// @route   POST /api/appointments/book
const bookAppointment = async (req, res) => {
  try {
    const { date, time, consultationType, notes } = req.body;

    if (!date || !time || !consultationType) {
      return res.status(400).json({ message: "Date, time, and consultation type are required." });
    }

    const appointment = await Appointment.create({
      user: req.user._id,
      date,
      time,
      consultationType,
      notes,
    });

    res.status(201).json({
      message: "Appointment booked successfully.",
      appointment,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error.", error: err.message });
  }
};

// @route   GET /api/appointments/my-appointments
const getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ user: req.user._id }).sort({ createdAt: -1 });

    res.status(200).json({
      count: appointments.length,
      appointments,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error.", error: err.message });
  }
};

module.exports = { bookAppointment, getMyAppointments };
