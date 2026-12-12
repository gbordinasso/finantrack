import api from './api';

export async function login(email, senha) {
    const resposta = await api.post('/auth/login', { email, senha })
    const { token, usuario } = resposta.data

    localStorage.setItem('token', token)
    localStorage.setItem('usuario', JSON.stringify(usuario))

    return usuario
}

export async function cadastrar(nome, email, senha) {
    const resposta = await api.post('/auth/cadastro', { nome, email, senha })
    return resposta.data;
}

export function logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
}

export function usuarioSalvo() {
    const texto = localStorage.getItem('usuario')
    return texto ? JSON.parse(texto) : null
}

export function salvarUsuario(usuario) {
    localStorage.setItem('usuario', JSON.stringify(usuario))
}