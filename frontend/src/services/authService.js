
import API from './api'
export const register = (data) => API.post('/api/auth/register', data).then(res => res.data)
export const login = (data) => API.post('/api/auth/login', data).then(res => res.data)
