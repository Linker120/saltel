import axiosClient from './axiosClient'
export const getAll = () => axiosClient.get('/api/incidents')
export const getById = (id) => axiosClient.get(`/api/incidents/${id}`)
export const create = (data) => axiosClient.post('/api/incidents', data)
export const update = (id, data) => axiosClient.put(`/api/incidents/${id}`, data)
export const remove = (id) => axiosClient.delete(`/api/incidents/${id}`)
export const getByEquipment = (equipmentId) => axiosClient.get(`/api/incidents/equipment/${equipmentId}`)
