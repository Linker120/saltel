import axiosClient from './axiosClient'
export const getAll = () => axiosClient.get('/api/equipment')
export const getById = (id) => axiosClient.get(`/api/equipment/${id}`)
export const create = (data) => axiosClient.post('/api/equipment', data)
export const update = (id, data) => axiosClient.put(`/api/equipment/${id}`, data)
export const remove = (id) => axiosClient.delete(`/api/equipment/${id}`)
