import Appointment from '../models/appointmentModel.js';
import nodemailer from 'nodemailer';

const addAppointment = async (req, res) => {
    const { title, name, occupation, mobile, email, productInterest, selectedProducts, appointmentDate, appointmentTime } = req.body;

    try {
        const newAppointment = new Appointment({
            title,
            name,
            occupation,
            mobile,
            email,
            productInterest,
            selectedProducts,
            appointmentDate: new Date(appointmentDate),
            appointmentTime,
        });
        await newAppointment.save();

        // Set up the email transporter
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: 'ramagomathy@student.tce.edu', // Your Gmail email address
                pass: 'sairam_2003' // Your Gmail password or app-specific password
            }
        });

        const adminMailOptions = {
            from: 'ramagomathy@student.tce.edu', // Sender's email address
            to: 'ramagomathy@student.tce.edu', // Admin email address
            cc: 'ramagomathyn@gmail.com', // Cc email address
            subject: 'New Appointment Request',
            text: `New appointment request received:\n\nTitle: ${title}\nName: ${name}\nOccupation: ${occupation}\nMobile: ${mobile}\nEmail: ${email}\nProduct Interest: ${productInterest}\nSelected Products: ${selectedProducts}\nAppointment Date: ${appointmentDate}\nAppointment Time: ${appointmentTime}`
        };

        const userMailOptions = {
            from: 'ramagomathy@student.tce.edu',
            to: email,
            subject: 'Appointment Request Confirmation',
            html: `
            <div style="font-family:Verdana, Geneva, Tahoma, sans-serif; max-width: 1000px; margin: 0 auto; padding: 20px; border: 2px solid black; border-radius: 10px;">
                <div style="text-align: center;">
                    <img src="https://i.imgur.com/uQDT9hC.png" alt="Company Logo" style="width: 500px; height: auto; margin-bottom: 20px;">
                </div>
                <hr style="border: 1px solid black;">
                <p>Dear ${title} <strong>${name}</strong>,</p>
                <p>Thank you for your appointment request.</p>
                <table style="border:1px solid black; border-collapse: collapse; width: 100%;">
                    <tr>
                        <td style="border: 1px solid black; padding: 8px;"><strong>Product Interest</strong></td>
                        <td style="border: 1px solid black; padding: 8px;">${productInterest}</td>
                    </tr>
                    <tr>
                        <td style="border: 1px solid black; padding: 8px;"><strong>Appointment Date</strong></td>
                        <td style="border: 1px solid black; padding: 8px;">${appointmentDate}</td>
                    </tr>
                    <tr>
                        <td style="border: 1px solid black; padding: 8px;"><strong>Appointment Time</strong></td>
                        <td style="border: 1px solid black; padding: 8px;">${appointmentTime}</td>
                    </tr>
                </table>
                <p>We will get back to you shortly to confirm your appointment.</p>
                <br>
                <p>Best regards,</p>
                <p style="color: rgb(67, 177, 50);"><strong>Fusion Green</strong></p>
            </div>
            `
        };

        // Send emails after storing data in the database
        transporter.sendMail(adminMailOptions, (error, info) => {
            if (error) {
                console.error('Error sending email to admin:', error); // Add this line for more detailed error logging
                return res.status(500).json({ success: false, message: 'Failed to send email to admin', error: error.message });
            }
            transporter.sendMail(userMailOptions, (error, info) => {
                if (error) {
                    console.error('Error sending email to user:', error); // Add this line for more detailed error logging
                    return res.status(500).json({ success: false, message: 'Failed to send email to user', error: error.message });
                }
                res.json({ success: true, message: 'Appointment created and emails sent successfully' });
            });
        });

    } catch (error) {
        console.error(error);
        res.json({ success: false, message: 'Error creating appointment', error: error.message });
    }
};

export { addAppointment };
