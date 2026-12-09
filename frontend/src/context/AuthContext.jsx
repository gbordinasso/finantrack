import { createContext, useContext, useState } from 'react';
import * as authService from '../services/authService';

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
    console.log('usuarioSalvo devolveu:', authService.usuarioSalvo())
    const [usuario, setUsuario] = useState(() => authService.usuarioSalvo())

    async function entrar(email, senha) {
        const dados = await authService.login(email, senha)
        setUsuario(dados)
    }

    function sair() {
        authService.logout()
        setUsuario(null)
    }

    return (
        <AuthContext.Provider value={{ usuario, entrar, sair }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    return useContext(AuthContext)
}