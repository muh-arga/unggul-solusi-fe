import axios from './axios';

export const getPenjualan = () => {
    return axios.get('/penjualan');
}

export const getPenjualanDetail = (id) => {
    return axios.get(`/penjualan/${id}`);
}

export const createPenjualan = (data) => {
    return axios.post('/penjualan', data);
}

export const updatePenjualan = (id, data) => {
    return axios.patch(`/penjualan/${id}`, data);
}

export const deletePenjualan = (id) => {
    return axios.delete(`/penjualan/${id}`);
}