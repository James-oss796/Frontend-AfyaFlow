import axios from 'axios';

const API_URL = 'http://localhost:8080';

export const registerPatient = async (data) => {
    const res = await axios.post(`${API_URL}/patient`, data);
    return res.data;
};

