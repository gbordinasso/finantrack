import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL
})

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token')

    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }

    return config
})

api.interceptors.response.use(
    (resposta) => resposta,
    (erro) => {
        const status = erro.response?.status
        const ehRotaDeAuth = erro.config?.url?.startsWith('/auth/')

        if (status === 401 && !ehRotaDeAuth) {
            localStorage.removeItem('token')
            localStorage.removeItem('usuario')
            sessionStorage.setItem('sessaoExpirada', '1')
            window.location.href = '/login'
        }

        return Promise.reject(erro)
    }
)

export default api;