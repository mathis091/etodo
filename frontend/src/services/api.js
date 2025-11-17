import axios from 'axios'

const api = axios.create({
    baseURL: 'http://localhost:3000'
})

// intercepteur pour add le tkn dauth dans le header de la req

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token')
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    }, 
    
    (error) => {
        return Promise.reject(error)
    }
)

export default api