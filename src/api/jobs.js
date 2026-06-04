import axios from 'axios';

const API_URL = 'http://localhost:5000/api/jobs';

const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        headers: {
            Authorization: token ? `Bearer ${token}` : '',
        }
    };
};

export const getJobs = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

export const getJobById = async (id) => {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
};

// Employer routes
export const getMyJobs = async () => {
    const response = await axios.get(`${API_URL}/my`, getAuthHeaders());
    return response.data;
};

export const createJob = async (jobData) => {
    const response = await axios.post(API_URL, jobData, getAuthHeaders());
    return response.data;
};

export const updateJob = async (id, jobData) => {
    const response = await axios.put(`${API_URL}/${id}`, jobData, getAuthHeaders());
    return response.data;
};

export const deleteJob = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`, getAuthHeaders());
    return response.data;
};
