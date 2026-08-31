import axiosClient from './axiosClient'
export const getAll = () => axiosClient.get('/api/alerts')
export const getById = (id) => axiosClient.get(`/api/alerts/${id}`)
export const create = (data) => axiosClient.post('/api/alerts', data)
export const update = (id, data) => axiosClient.put(`/api/alerts/${id}`, data)
export const remove = (id) => axiosClient.delete(`/api/alerts/${id}`)
export const acknowledge = (id) => axiosClient.patch(`/api/alerts/${id}/acknowledge`)
export const getByEquipment = (equipmentId) => axiosClient.get(`/api/alerts/equipment/${equipmentId}`)
