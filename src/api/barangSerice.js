import axios from './axios';

export const getBarang = () => {
    return axios.get('/barang');
}

export const getBarangDetail = (id) => {
    return axios.get(`/barang/${id}`);
}

export const createBarang = (data) => {
    return axios.post('/barang', data);
}

export const updateBarang = (id, data) => {
    return axios.patch(`/barang/${id}`, data);
}

export const deleteBarang = (id) => {
    return axios.delete(`/barang/${id}`);
}