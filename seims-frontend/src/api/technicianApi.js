import axiosClient from './axiosClient'
export const getAll = () => axiosClient.get('/api/technicians')
export const getById = (id) => axiosClient.get(`/api/technicians/${id}`)
export const create = (data) => axiosClient.post('/api/technicians', data)
export const update = (id, data) => axiosClient.put(`/api/technicians/${id}`, data)
export const remove = (id) => axiosClient.delete(`/api/technicians/${id}`)
export const getMaintenance = (id) => axiosClient.get(`/api/technicians/${id}/maintenance`)
