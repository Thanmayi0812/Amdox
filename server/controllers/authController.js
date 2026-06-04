const User = require('../models/User');
const OTP = require('../models/OTP');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { sendOTP } = require('../utils/email');

const generateOTP = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
};

exports.register = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        // Check if user exists
        let user = await User.findOne({ email });
        if (user) {
            if (user.isVerified) {
                return res.status(400).json({ message: 'User already exists and is verified' });
            }
            // User exists but not verified - allow re-registration to retry OTP
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        if (!user) {
            user = new User({
                name,
                email,
                password: hashedPassword,
                role,
            });
            await user.save();
        } else {
            user.name = name;
            user.password = hashedPassword;
            user.role = role;
            await user.save();
        }

        // Generate and save OTP
        const otpCode = generateOTP();
        await OTP.findOneAndDelete({ email }); // Delete old OTP if exists
        
        const otpRecord = new OTP({
            email,
            otp: otpCode,
        });
        await otpRecord.save();

        // Send OTP via email
        const emailSent = await sendOTP(email, otpCode);
        
        if (!emailSent) {
            // For demo purposes, we might still want to return the OTP in response if email setup fails locally
            console.log(`Failed to send email. Demo OTP for ${email}: ${otpCode}`);
        } else {
            console.log(`Email sent. Demo OTP for ${email}: ${otpCode}`);
        }

        res.status(200).json({ 
            message: 'Registration initiated. OTP sent to email.',
            requiresOTP: true,
            // Only sending OTP back for easy testing, remove in production
            _demoOtp: otpCode 
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error during registration' });
    }
};

exports.verifyOTP = async (req, res) => {
    try {
        const { email, otp } = req.body;

        const otpRecord = await OTP.findOne({ email });
        if (!otpRecord) {
            return res.status(400).json({ message: 'OTP expired or not found' });
        }

        if (otpRecord.otp !== otp) {
            return res.status(400).json({ message: 'Invalid OTP' });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'User not found' });
        }

        user.isVerified = true;
        await user.save();

        // Delete successful OTP
        await OTP.findOneAndDelete({ email });

        // Generate JWT
        const payload = {
            user: {
                id: user.id,
                role: user.role,
            }
        };

        const token = jwt.sign(payload, process.env.JWT_SECRET || 'supersecretjwtkey123', { expiresIn: '7d' });

        res.status(200).json({
            message: 'Email verified successfully',
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error during verification' });
    }
};

exports.resendOTP = async (req, res) => {
    try {
        const { email } = req.body;
        const user = await User.findOne({ email });
        
        if (!user) {
            return res.status(400).json({ message: 'User not found' });
        }
        
        if (user.isVerified) {
            return res.status(400).json({ message: 'User is already verified' });
        }
        
        const otpCode = generateOTP();
        await OTP.findOneAndDelete({ email });
        
        const otpRecord = new OTP({
            email,
            otp: otpCode,
        });
        await otpRecord.save();
        
        const emailSent = await sendOTP(email, otpCode);
        if (!emailSent) {
            console.log(`Failed to send email. Demo OTP for ${email}: ${otpCode}`);
        } else {
            console.log(`Email sent. Demo OTP for ${email}: ${otpCode}`);
        }
        
        res.status(200).json({
            message: 'OTP resent to email',
            _demoOtp: otpCode
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error during resend OTP' });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Invalid Credentials' });
        }

        if (!user.isVerified) {
            return res.status(400).json({ message: 'Please verify your email first', requiresOTP: true });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid Credentials' });
        }

        const payload = {
            user: {
                id: user.id,
                role: user.role,
            }
        };

        const token = jwt.sign(payload, process.env.JWT_SECRET || 'supersecretjwtkey123', { expiresIn: '7d' });

        res.status(200).json({
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error during login' });
    }
};

exports.socialLogin = async (req, res) => {
    try {
        const { email, name, role = 'jobseeker' } = req.body;

        if (!email) {
            return res.status(400).json({ message: 'Email required for social login' });
        }

        let user = await User.findOne({ email });

        // If user does not exist, create a new one
        if (!user) {
            user = new User({
                name: name || 'User',
                email,
                password: await bcrypt.hash(Math.random().toString(36), 10), // Dummy password 
                role,
            });
            
            // Bypass email verification for social login
            user.isVerified = true;
            await user.save();
        }

        // Generate standard backend JWT
        const payload = {
            user: {
                id: user.id,
                role: user.role,
            },
        };

        const token = jwt.sign(payload, process.env.JWT_SECRET || 'supersecretjwtkey123', { expiresIn: '7d' });

        res.status(200).json({
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error during social login' });
    }
};
