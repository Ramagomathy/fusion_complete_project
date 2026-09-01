const express = require('express');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Serve the static files from the public directory
app.use(express.static(path.join(__dirname, 'public')));

// Handle form submission
app.post('/send_mail', (req, res) => {
    const { title, name, mobile, email, productInterest, appointmentDate, appointmentTime } = req.body;

    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: 'from', // Your Gmail email address
            pass: 'pass' // Your Gmail password
        }
    });

    const adminMailOptions = {
        from: 'from.com', // Sender's email address
        to: 'to',
        subject: 'New Appointment Request',
        text: `New appointment request received:\n\nTitle: ${title}\nName: ${name}\nMobile: ${mobile}\nEmail: ${email}\nProduct Interest: ${productInterest}\nAppointment Date: ${appointmentDate}\nAppointment Time: ${appointmentTime}`
    };

    const userMailOptions = {
        from: 'from',
        to: email,
        subject: 'Appointment Request Confirmation',
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 1000px; margin: 0 auto; padding: 20px; border: 2px solid black; border-radius: 10px;">
                <div style="text-align: center;">
                    <img src="https://i.imgur.com/uQDT9hC.png" alt="Company Logo" style="width: 500px; height: auto; margin-bottom: 20px;">
                </div>
                
                <p>Dear ${title} ${name},</p>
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
                <p>Fusion Green</p>
            </div>
        `
    };

    transporter.sendMail(adminMailOptions, (error, info) => {
        if (error) {
            return res.status(500).send('Failed to send admin email.');
        }
        transporter.sendMail(userMailOptions, (error, info) => {
            if (error) {
                return res.status(500).send('Failed to send user email.');
            }
            res.send('Emails sent successfully.');
        });
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
