
import API from './api'
export const fetchProducts = () => API.get('/api/products').then(res => res.data)
export const fetchProductById = (id) => API.get('/api/products/' + id).then(res => res.data)
export const createProduct = (data) => API.post('/api/products', data).then(res => res.data)
