import axios from './axios';

export const getPelanggan = () => {
    return axios.get('/pelanggan');
}

export const getPelangganDetail = (id) => {
    return axios.get(`/pelanggan/${id}`);
}

export const createPelanggan = (data) => {
    return axios.post('/pelanggan', data);
}

export const updatePelanggan = (id, data) => {
    return axios.patch(`/pelanggan/${id}`, data);
}

export const deletePelanggan = (id) => {
    return axios.delete(`/pelanggan/${id}`);
}