const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// @route   POST api/auth/register
// @desc    Register user & send OTP
// @access  Public
router.post('/register', authController.register);

// @route   POST api/auth/verify-otp
// @desc    Verify OTP
// @access  Public
router.post('/verify-otp', authController.verifyOTP);

// @route   POST api/auth/resend-otp
// @desc    Resend OTP for unverified user
// @access  Public
router.post('/resend-otp', authController.resendOTP);

// @route   POST api/auth/login
// @desc    Login user & get token
// @access  Public
router.post('/login', authController.login);

// @route   POST api/auth/social-login
// @desc    Login user via Firebase & get token
// @access  Public
router.post('/social-login', authController.socialLogin);

module.exports = router;
