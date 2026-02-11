const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// Generate JWT
const generateToken = (id) => {
    console.log('JWT_SECRET being used:', process.env.JWT_SECRET);
    if (!process.env.JWT_SECRET) {
        console.error('CRITICAL ERROR: JWT_SECRET IS MISSING!');
    }
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};

// @desc    Register new user
// @route   POST /api/auth/register
// @access  Public
// Email Service
const sendEmail = require('../utils/emailService');

// @desc    Register new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
    console.log('📌 registerUser called:', req.body.email); // Debug log
    const { name, email, password, phoneNumber, address, city, country, cnic } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ message: 'Please add all fields' });
    }

    try {
        // Check if user exists
        let user = await User.findOne({ where: { email } });
        console.log('🔍 User lookup result:', user ? `Found (Verified: ${user.isVerified})` : 'Not Found');

        if (user) {
            if (user.isVerified) {
                return res.status(400).json({ message: 'User already exists' });
            }
            // User exists but not verified -> Resend OTP
            const otp = Math.floor(100000 + Math.random() * 900000).toString();
            const otpExpires = new Date(Date.now() + 10 * 60 * 1000);

            // Hash password again in case they changed it
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);

            user.name = name;
            user.password = hashedPassword;
            user.phoneNumber = phoneNumber;
            user.address = address;
            user.city = city;
            user.country = country;
            user.cnic = cnic;
            user.otp = otp;
            user.otpExpires = otpExpires;
            user.role = 'SUPER_ADMIN'; // Update role just in case
            await user.save();

            // Send OTP Email
            const message = `Your confirmation code is ${otp}. Valid for 10 minutes.`;
            await sendEmail({
                email: user.email,
                subject: 'Verify your E-Services Account',
                message,
                html: `<h3>Your Verification Code</h3><h1>${otp}</h1><p>This code is valid for 10 minutes.</p>`
            });

            return res.status(200).json({
                _id: user.id,
                email: user.email,
                message: 'Account pending verification. New OTP sent.'
            });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Generate OTP
        const otp = Math.floor(100000 + Math.random() * 900000).toString(); // 6 digit OTP
        const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

        // Create user (inactive/unverified)
        user = await User.create({
            name,
            email,
            password: hashedPassword,
            phoneNumber,
            address,
            city,
            country,
            cnic,
            otp,
            otpExpires,
            isVerified: false,
            role: 'SUPER_ADMIN' // Force all new public registrations to be SUPER_ADMIN
        });

        if (user) {
            // Send OTP Email
            const message = `Your confirmation code is ${otp}. Valid for 10 minutes.`;
            try {
                await sendEmail({
                    email: user.email,
                    subject: 'Verify your E-Services Account',
                    message,
                    html: `<h3>Your Verification Code</h3><h1>${otp}</h1><p>This code is valid for 10 minutes.</p>`
                });

                res.status(201).json({
                    _id: user.id,
                    email: user.email,
                    message: 'Registration successful. Please verify your email with the OTP sent.'
                });
            } catch (emailError) {
                console.error('Email send failure:', emailError);
                // Still create user but return warning? Or delete user? 
                // For MVP, letting user exist but they need to resend OTP or contact support.
                res.status(201).json({
                    _id: user.id,
                    email: user.email,
                    message: 'User registered but failed to send OTP email.'
                });
            }
        } else {
            res.status(400).json({ message: 'Invalid user data' });
        }
    } catch (error) {
        console.error('❌ Registration Error:', error);
        res.status(500).json({ message: error.message });
    }
};

// @desc    Verify OTP and Activate User
// @route   POST /api/auth/verify
// @access  Public
const verifyOTP = async (req, res) => {
    const { email, otp } = req.body;

    try {
        const user = await User.findOne({ where: { email } });

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        if (user.otp === otp && user.otpExpires > Date.now()) {
            user.isVerified = true;
            user.otp = null;
            user.otpExpires = null;
            await user.save();

            res.json({
                _id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: generateToken(user.id),
                message: 'Account verified successfully'
            });
        } else {
            res.status(400).json({ message: 'Invalid or expired OTP' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Authenticate a user
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        // Check for user email
        const user = await User.findOne({ where: { email } });

        if (user && (await bcrypt.compare(password, user.password))) {
            if (!user.isVerified) {
                // Check if grace period (24 hours) has expired
                const oneDayInMs = 24 * 60 * 60 * 1000;
                const timeSinceCreation = Date.now() - new Date(user.createdAt).getTime();

                if (timeSinceCreation > oneDayInMs) {
                    return res.status(403).json({
                        message: 'Account suspended. Please verify your email to access your account.',
                        requiresVerification: true,
                        email: user.email // Send back email to help frontend redirect
                    });
                }

                // If within grace period, allow login but with warning flag
            }
            res.json({
                _id: user.id, // Keeping _id for frontend compatibility
                name: user.name,
                email: user.email,
                role: user.role,
                token: generateToken(user.id),
                permissions: user.permissions, // Send permissions to frontend
                requiresVerification: !user.isVerified
            });
        } else {
            res.status(400).json({ message: 'Invalid credentials' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getMe = async (req, res) => {
    // Middleware should attach req.user
    // Implementation depends on authMiddleware update
    res.status(200).json(req.user);
};

module.exports = {
    registerUser,
    loginUser,
    getMe,
    verifyOTP
};
