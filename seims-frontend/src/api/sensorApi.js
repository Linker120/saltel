import axiosClient from './axiosClient'
export const getAll = () => axiosClient.get('/api/sensors')
export const getById = (id) => axiosClient.get(`/api/sensors/${id}`)
export const create = (data) => axiosClient.post('/api/sensors', data)
export const update = (id, data) => axiosClient.put(`/api/sensors/${id}`, data)
export const remove = (id) => axiosClient.delete(`/api/sensors/${id}`)
export const getByDevice = (deviceId) => axiosClient.get(`/api/sensors/device/${deviceId}`)
export const getReadings = (id) => axiosClient.get(`/api/sensors/${id}/readings`)
export const addReading = (id, data) => axiosClient.post(`/api/sensors/${id}/readings`, data)
