import axios from 'axios';

const API_URL = 'http://localhost:8080';

export const getAppointments = async () => {
    const res = await axios.get(`${API_URL}/appointments`);
    return res.data;
};

export const bookAppointment = async (data) => {
    const res = await axios.post(`${API_URL}/appointments`, data);
    return res.data;
}