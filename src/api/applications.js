import axios from 'axios';

const API_URL = 'http://localhost:5000/api/applications';

const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        headers: {
            Authorization: token ? `Bearer ${token}` : '',
        }
    };
};

export const applyForJob = async (applicationData) => {
    const response = await axios.post(API_URL, applicationData, getAuthHeaders());
    return response.data;
};

export const getMyApplications = async () => {
    const response = await axios.get(`${API_URL}/my`, getAuthHeaders());
    return response.data;
};

export const getApplicationsForEmployer = async () => {
    const response = await axios.get(`${API_URL}/employer`, getAuthHeaders());
    return response.data;
};

export const updateApplicationStatus = async (id, status) => {
    const response = await axios.put(`${API_URL}/${id}`, { status }, getAuthHeaders());
    return response.data;
};
