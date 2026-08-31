import axiosClient from './axiosClient'
export const getAll = () => axiosClient.get('/api/equipment-categories')
export const getById = (id) => axiosClient.get(`/api/equipment-categories/${id}`)
export const create = (data) => axiosClient.post('/api/equipment-categories', data)
export const update = (id, data) => axiosClient.put(`/api/equipment-categories/${id}`, data)
export const remove = (id) => axiosClient.delete(`/api/equipment-categories/${id}`)
