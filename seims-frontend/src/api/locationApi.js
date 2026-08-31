import axiosClient from './axiosClient'
export const getAll = () => axiosClient.get('/api/locations')
export const getById = (id) => axiosClient.get(`/api/locations/${id}`)
export const create = (data) => axiosClient.post('/api/locations', data)
export const update = (id, data) => axiosClient.put(`/api/locations/${id}`, data)
export const remove = (id) => axiosClient.delete(`/api/locations/${id}`)
