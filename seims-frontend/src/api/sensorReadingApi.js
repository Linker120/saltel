import axiosClient from './axiosClient'
export const getAll = () => axiosClient.get('/api/sensor-readings')
export const getById = (id) => axiosClient.get(`/api/sensor-readings/${id}`)
export const create = (data) => axiosClient.post('/api/sensor-readings', data)
export const remove = (id) => axiosClient.delete(`/api/sensor-readings/${id}`)
export const getByDevice = (deviceId) => axiosClient.get(`/api/sensor-readings/device/${deviceId}`)
