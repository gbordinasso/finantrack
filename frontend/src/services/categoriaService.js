import api from './api';

export async function listarCategorias(tipo) {
    const resposta = await api.get('/categorias', { params: { tipo } });

    return resposta.data;
}