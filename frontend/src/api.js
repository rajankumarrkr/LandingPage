import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const getLinks = async () => {
    const response = await axios.get(`${API_BASE_URL}/links`);
    return response.data;
};

export const updateLinks = async (links) => {
    const response = await axios.post(`${API_BASE_URL}/links`, links);
    return response.data;
};
