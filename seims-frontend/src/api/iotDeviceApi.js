import axiosClient from './axiosClient'
export const getAll = () => axiosClient.get('/api/iot-devices')
export const getById = (id) => axiosClient.get(`/api/iot-devices/${id}`)
export const create = (data) => axiosClient.post('/api/iot-devices', data)
export const update = (id, data) => axiosClient.put(`/api/iot-devices/${id}`, data)
export const remove = (id) => axiosClient.delete(`/api/iot-devices/${id}`)
export const getReadings = (id) => axiosClient.get(`/api/iot-devices/${id}/readings`)
