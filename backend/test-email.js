const nodemailer = require('nodemailer');
const dotenv = require('dotenv');

// Load env vars
dotenv.config();

console.log('Testing Email Service...');
console.log('User:', 'mmt.ranaabuhurairah@gmail.com');
console.log('Pass Length:', process.env.EMAIL_PASS ? process.env.EMAIL_PASS.length : 'MISSING');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'mmt.ranaabuhurairah@gmail.com',
        pass: process.env.EMAIL_PASS
    }
});

const mailOptions = {
    from: '"Test Script" <mmt.ranaabuhurairah@gmail.com>',
    to: 'mmt.ranaabuhurairah@gmail.com', // Sending to self for test
    subject: 'Test Email from Script',
    text: 'If you receive this, the email configuration is correct.',
};

transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
        console.log('❌ Error:', error);
    } else {
        console.log('✅ Email sent:', info.response);
    }
});
