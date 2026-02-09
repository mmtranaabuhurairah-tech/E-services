const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
    // 1. Create Transporter
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: 'mmt.ranaabuhurairah@gmail.com', // process.env.EMAIL_USER
            pass: process.env.EMAIL_PASS // App Password
        }
    });

    // 2. Define Email Options
    const mailOptions = {
        from: '"E-Services Support" <mmt.ranaabuhurairah@gmail.com>',
        to: options.email,
        subject: options.subject,
        text: options.message,
        html: options.html
    };

    // 3. Send Email
    try {
        const info = await transporter.sendMail(mailOptions);
        console.log('✅ Email sent: %s', info.messageId);
    } catch (error) {
        console.error('❌ Error sending email:', error);
        throw error; // Re-throw to be caught by controller
    }
};

module.exports = sendEmail;
