import axios from 'axios';

const API_URL = 'http://localhost:5000/api/auth';

export const registerUser = async (userData) => {
    const response = await axios.post(`${API_URL}/register`, userData);
    return response.data;
};

export const verifyOTP = async (email, otp) => {
    const response = await axios.post(`${API_URL}/verify-otp`, { email, otp });
    return response.data;
};

export const resendOTP = async (email) => {
    const response = await axios.post(`${API_URL}/resend-otp`, { email });
    return response.data;
};

export const loginUser = async (credentials) => {
    const response = await axios.post(`${API_URL}/login`, credentials);
    return response.data;
};

export const socialLogin = async (userData) => {
    const response = await axios.post(`${API_URL}/social-login`, userData);
    return response.data;
};
