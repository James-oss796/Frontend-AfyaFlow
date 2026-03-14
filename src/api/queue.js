import axios from "axios";

const API_URL = 'http://localhost:8080';

export const getQueue = async () => {
    const res = await axios.get(`${API_URL}/queue`);
    return res.data;
};

export const addToQueue = async (queueData) => {
    const res = await axios.post(`${API_URL}/queue`, queueData);
    return res.data;
};