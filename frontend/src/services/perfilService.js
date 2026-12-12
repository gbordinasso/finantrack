import api from './api';

export async function atualizarNome(nome) {
    const resposta = await api.put('/perfil', { nome });

    return resposta.data;
}

export async function alterarEmail(novoEmail, senhaAtual) {
    const resposta = await api.put('/perfil/email', { novoEmail, senhaAtual });

    return resposta.data;
}

export async function alterarSenha(senhaAtual, novaSenha) {
    await api.put('/perfil/senha', { senhaAtual, novaSenha });
}