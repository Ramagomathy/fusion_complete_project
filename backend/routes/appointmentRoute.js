import express from 'express';
import { addAppointment } from '../controllers/appointmentController.js';
import appointmentModel from "../models/appointmentModel.js";

const router = express.Router();

// Route to handle appointment creation
router.post('/add', addAppointment);
router.get("/appointments", async (req, res) => {
    try {
      const appointments = await appointmentModel.find({});
      res.json({ success: true, appointments });
    } catch (error) {
      console.error("Error retrieving appointments:", error);
      res.status(500).json({ success: false, message: "Error retrieving appointments" });
    }
  });
  router.delete('/appointments/:id', async (req, res) => {
    try {
      const appointment = await appointmentModel.findByIdAndDelete(req.params.id);
      if (!appointment) {
        return res.status(404).json({ success: false, message: 'Appointment not found' });
      }
      res.json({ success: true, message: 'Appointment removed successfully' });
    } catch (error) {
      console.error('Error removing appointment:', error);
      res.status(500).json({ success: false, message: 'Server error' });
    }
  });

export default router;
