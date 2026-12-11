import api from './api';

export async function buscarDashboard(mes) {
    const resposta = await api.get('/dashboard', { 
        params: mes ? { mes } : {}, 
    })

    return resposta.data;
}