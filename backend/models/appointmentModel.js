import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema({
    title: { type: String, required: true },
    name: { type: String, required: true },
    occupation: { type: String, required: true },
    mobile: { type: String, required: true },
    email: { type: String, required: true },
    productInterest: { type: String, required: true },
    selectedProducts: { type: [String], required: true },
    appointmentDate: { type: Date, required: true },
    appointmentTime: { type: String, required: true },
});

const Appointment = mongoose.model('Appointment', appointmentSchema);

export default Appointment;
