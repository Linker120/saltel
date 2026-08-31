import axiosClient from './axiosClient'
export const getAll = () => axiosClient.get('/api/maintenance')
export const getById = (id) => axiosClient.get(`/api/maintenance/${id}`)
export const create = (data) => axiosClient.post('/api/maintenance', data)
export const update = (id, data) => axiosClient.put(`/api/maintenance/${id}`, data)
export const remove = (id) => axiosClient.delete(`/api/maintenance/${id}`)
export const getByEquipment = (equipmentId) => axiosClient.get(`/api/maintenance/equipment/${equipmentId}`)
