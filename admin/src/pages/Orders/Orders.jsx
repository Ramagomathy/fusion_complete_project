import React, { useState, useEffect } from 'react';
import './Orders.css';
import { toast } from "react-toastify";
import axios from "axios";
import { assets } from '../../assets/assets';

const Orders = ({ url }) => {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetchAllAppointments();
  }, []);

  const fetchAllAppointments = async () => {
    try {
      const response = await axios.get(`${url}/api/appointment/appointments`);
      if (response.data.success) {
        setAppointments(response.data.appointments);
      } else {
        toast.error("Error fetching appointments");
      }
    } catch (error) {
      console.error("Error fetching appointments:", error);
      toast.error("Error fetching appointments");
    }
  };

  const removeAppointment = async (id) => {
    try {
      const response = await axios.delete(`${url}/api/appointment/appointments/${id}`);
      if (response.data.success) {
        setAppointments((prevAppointments) =>
          prevAppointments.filter((appointment) => appointment._id !== id)
        );
        toast.success("Appointment removed successfully");
      } else {
        toast.error("Error removing appointment");
      }
    } catch (error) {
      console.error("Error removing appointment:", error);
      toast.error("Error removing appointment");
    }
  };
  return (
    <div className='appointment add'>
      <h3>Appointments</h3>
      <div className="appointment-list">
        {appointments.map((appointment) => (
          <div key={appointment._id} className='appointment-item'>
            <img src={assets.appoint_icon} alt="appointment_icon" />
            <div>
              <p className='appointment-item-name'>{appointment.name}</p>
              <p className='appointment-item-occupation'>{appointment.occupation}</p>
              <p className='appointment-item-mobile'>{appointment.mobile}</p>
              <p className='appointment-item-product'>{appointment.productInterest}</p>
              <p className='appointment-item-date'>{appointment.appointmentDate}</p>
              <p className='appointment-item-time'>{appointment.appointmentTime}</p>
              <button onClick={() => removeAppointment(appointment._id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
