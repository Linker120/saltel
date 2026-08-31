import axiosClient from './axiosClient'
export const login = (data) => axiosClient.post('/api/auth/login', data)
export const register = (data) => axiosClient.post('/api/auth/register', data)
