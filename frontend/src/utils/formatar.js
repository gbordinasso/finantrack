export function moeda(valor) {
    return Number(valor).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

export function mesAtual() {
    const hoje = new Date();
    const mes = String(hoje.getMonth() + 1).padStart(2, '0');

    return `${hoje.getFullYear()}-${mes}`;
}

export function mesPorExtenso(mes) {
    const [ano, numero] = mes.split('-');
    const data = new Date(Number(ano), Number(numero) - 1, 1);
    const nome = data.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });

    return nome.charAt(0).toUpperCase() + nome.slice(1);
}

const meses = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']

export function dataCurta(dataIso) {
    const [ano, mes, dia] = dataIso.split('-');

    return `${dia} ${meses[Number(mes) - 1]} ${ano}`;
}

export function dataBR(iso) {
    const [ano, mes, dia] = iso.split('-');

    return `${dia}/${mes}/${ano}`;
}

export function hoje() {
    const agora = new Date();
    const mes = String(agora.getMonth() + 1).padStart(2, '0');
    const dia = String(agora.getDate()).padStart(2, '0');

    return `${agora.getFullYear()}-${mes}-${dia}`;
}


export function iniciais(nome) {
    const partes = nome.trim().split(/\s+/);
    const primeira = partes[0]?.[0] ?? '';
    const ultima = partes.length > 1 ? partes[partes.length - 1][0] : '';

    return (primeira + ultima).toUpperCase();
}