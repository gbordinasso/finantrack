import api from './api';

export async function listarTransacoes(filtros = {}) {
    const resposta = await api.get('/transacoes', { params: filtros });

    return resposta.data;
}

export async function buscarResumo(periodo = {}) {
    const resposta = await api.get('/transacoes/resumo', { params: periodo });

    return resposta.data;
}

export async function criarTransacao(dados) {
    const resposta = await api.post('/transacoes', dados);

    return resposta.data;
}

export async function editarTransacao(id, dados) {
    const resposta = await api.put(`/transacoes/${id}`, dados);

    return resposta.data;
}

export async function excluirTransacao(id) {
    await api.delete(`/transacoes/${id}`);
}