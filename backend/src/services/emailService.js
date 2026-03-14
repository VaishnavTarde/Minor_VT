const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail', // You can change this to your preferred provider
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

const sendEmail = async (to, subject, html) => {
    try {
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to,
            subject,
            html
        };

        const info = await transporter.sendMail(mailOptions);
        console.log('Email sent: ' + info.response);
        return true;
    } catch (error) {
        console.error('Error sending email:', error);
        return false;
    }
};

const sendEventReminder = async (email, eventName, daysLeft, type = 'event', details = {}) => {
    const isToday = daysLeft === 0;
    const subject = isToday
        ? `Reminder: ${eventName} is TODAY!`
        : `Reminder: ${eventName} is in ${daysLeft} days!`;
    let html = '';

    if (type === 'registration') {
        html = `
            <div style="font-family: Arial, sans-serif; padding: 20px; color: #333; border: 1px solid #eee; border-radius: 10px; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #e63946;">Registration Deadline Approaching!</h2>
                <p>Hello,</p>
                <p>This is a reminder that the registration for <strong>${eventName}</strong> closes in <strong>${daysLeft} days</strong>.</p>
                <p>Don't miss out! Register now on the portal.</p>
                <br>
                <p>Best regards,<br>Campus Connect Team</p>
            </div>
        `;
    } else {
        // Event Reminder Template
        html = `
            <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 0; color: #333; border: 1px solid #eee; border-radius: 12px; max-width: 600px; margin: 0 auto; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.05);">
                <!-- Poster Image (Clickable) -->
                <a href="http://localhost:5173/events" style="display: block; text-decoration: none;">
                    <div style="width: 100%; height: 250px; background-color: #f0f0f0; background-image: url('${details.image}'); background-size: cover; background-position: center;"></div>
                </a>
                
                <div style="padding: 25px;">
                    <h2 style="color: #2c3e50; margin-top: 0; font-size: 24px;">${eventName}</h2>
                    <p style="color: #666; font-size: 16px; margin-bottom: 20px;">Hosted by <strong>${details.club || 'Campus Connect'}</strong></p>
                    
                    <p>Hello,</p>
                    <p>We hope this email finds you well!</p>
                    <p>This is a gentle reminder that <strong>${eventName}</strong> is ${isToday ? 'happening <strong>TODAY</strong>' : `just <strong>${daysLeft} days away</strong>`}.</p>
                    
                    <div style="background-color: #f8f9fa; padding: 20px; border-radius: 12px; margin: 25px 0; border-left: 5px solid #457b9d;">
                        <table style="width: 100%; border-collapse: collapse;">
                            <tr>
                                <td style="padding: 8px 0; width: 40px; font-size: 20px;">📅</td>
                                <td style="padding: 8px 0;"><strong>Date:</strong> ${details.date}</td>
                            </tr>
                            <tr>
                                <td style="padding: 8px 0; width: 40px; font-size: 20px;">⏰</td>
                                <td style="padding: 8px 0;"><strong>Time:</strong> ${details.time}</td>
                            </tr>
                            <tr>
                                <td style="padding: 8px 0; width: 40px; font-size: 20px;">📍</td>
                                <td style="padding: 8px 0;"><strong>Venue:</strong> ${details.venue}</td>
                            </tr>
                            <tr>
                                <td style="padding: 8px 0; width: 40px; font-size: 20px;">🏷️</td>
                                <td style="padding: 8px 0;"><strong>Type:</strong> ${details.type}</td>
                            </tr>
                        </table>
                    </div>

                    <p>We look forward to seeing you there! Don't miss out.</p>
                    
                    <div style="text-align: center; margin-top: 30px;">
                        <a href="http://localhost:5173/events" style="background-color: #457b9d; color: white; padding: 12px 30px; text-decoration: none; border-radius: 30px; font-weight: bold; display: inline-block;">View Event Details</a>
                    </div>
                    
                    <p style="margin-top: 40px; border-top: 1px solid #eee; padding-top: 20px; font-size: 13px; color: #999;">
                        Best regards,<br>The Campus Connect Team
                    </p>
                </div>
            </div>
        `;
    }

    return await sendEmail(email, subject, html);
};

const sendWelcomeEmail = async (email, name) => {
    const subject = 'Welcome to Campus Connect!';
    const html = `
        <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
            <h2 style="color: #2a9d8f;">Welcome to Campus Connect!</h2>
            <p>Hi ${name},</p>
            <p>We are thrilled to have you on board. Campus Connect is your one-stop platform for all college events, clubs, and updates.</p>
            <p><strong>What you can do:</strong></p>
            <ul>
                <li>Browse and register for upcoming events and hackathons.</li>
                <li>Join clubs and communities.</li>
                <li>Stay updated with real-time notifications.</li>
            </ul>
            <p>Explore now: <a href="http://localhost:5173" style="color: #264653; text-decoration: none; font-weight: bold;">Visit Dashboard</a></p>
            <br>
            <p>Best regards,<br>The Campus Connect Team</p>
        </div>
    `;

    return await sendEmail(email, subject, html);
};

module.exports = {
    sendEmail,
    sendEventReminder,
    sendWelcomeEmail
};
