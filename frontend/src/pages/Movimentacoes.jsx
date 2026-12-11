import { useEffect, useState } from 'react';
import { ArrowUp, ArrowDown, RotateCcw, Plus, Pencil, Trash2 } from 'lucide-react';
import { listarTransacoes, buscarResumo } from '../services/transacaoService';
import { moeda, dataBR } from '../utils/formatar';
import ModalMovimentacao from '../components/ModalMovimentacao';
import ConfirmarExclusao from '../components/ConfirmarExclusao';
import './Movimentacoes.css';

const FILTROS_VAZIOS = { aba: 'TODAS', mes: '', dataInicial: '', dataFinal: '' }

const ABAS = [
    { valor: 'TODAS', rotulo: 'Todas' },
    { valor: 'RECEITA', rotulo: 'Receitas' },
    { valor: 'DESPESA', rotulo: 'Despesas' },
]

function Movimentacoes() {
    const [filtros, setFiltros] = useState(FILTROS_VAZIOS);
    const [resumo, setResumo] = useState(null);
    const [transacoes, setTransacoes] = useState([]);
    const [modalAberto, setModalAberto] = useState(false);
    const [emEdicao, setEmEdicao] = useState(null);
    const [paraExcluir, setParaExcluir] = useState(null);
    const [erro, setErro] = useState('');
    const [carregando, setCarregando] = useState(true);

    useEffect(() => {
        const periodo = {}
        if (filtros.mes) periodo.mes = filtros.mes
        if (filtros.dataInicial) periodo.dataInicial = filtros.dataInicial
        if (filtros.dataFinal) periodo.dataFinal = filtros.dataFinal

        const params = { ...periodo }
        if (filtros.aba !== 'TODAS') params.tipo = filtros.aba

        Promise.all([listarTransacoes(params), buscarResumo(periodo)])
            .then(([lista, totais]) => {
                setTransacoes(lista)
                setResumo(totais)
            })
            .catch((e) => {
                setResumo(null)
                setErro(e.response ? e.response.data.mensagem : 'Não foi possível conectar ao servidor.')
            })
            .finally(() => setCarregando(false))
    }, [filtros])

    function atualizar(mudancas) {
        setCarregando(true)
        setErro('')
        setFiltros({ ...filtros, ...mudancas })
    }

    function fecharModal() {
        setModalAberto(false)
        setEmEdicao(null)
    }

    return (
        <div>
            <header className="pagina__topo">
                <div>
                    <h1 className="pagina__titulo">Movimentações</h1>
                    <p className="pagina__subtitulo">Todas as suas receitas e despesas</p>
                </div>

                <button
                    type="button"
                    className="botao botao--verde botao--com-icone"
                    onClick={() => setModalAberto(true)}
                >
                    <Plus size={16} />
                    Adicionar movimentação
                </button>
            </header>

            <section className="filtros">
                <div className="filtros__linha">
                    <div className="filtros__campo">
                        <label htmlFor="mes">Mês</label>
                        <input
                            id="mes"
                            type="month"
                            value={filtros.mes}
                            onChange={(e) => atualizar({ mes: e.target.value, dataInicial: '', dataFinal: '' })}
                        />
                    </div>

                    <div className="filtros__campo">
                        <label htmlFor="dataInicial">Data inicial</label>
                        <input
                            id="dataInicial"
                            type="date"
                            value={filtros.dataInicial}
                            onChange={(e) => atualizar({ dataInicial: e.target.value, mes: '' })}
                        />
                    </div>

                    <div className="filtros__campo">
                        <label htmlFor="dataFinal">Data final</label>
                        <input
                            id="dataFinal"
                            type="date"
                            value={filtros.dataFinal}
                            onChange={(e) => atualizar({ dataFinal: e.target.value, mes: '' })}
                        />
                    </div>

                    <button
                        type="button"
                        className="botao botao--claro filtros__limpar"
                        onClick={() => atualizar(FILTROS_VAZIOS)}
                    >
                        <RotateCcw size={14} />
                        Limpar filtros
                    </button>
                </div>

                <div className="filtros__rodape">
                    <div className="abas">
                        {ABAS.map((aba) => (
                            <button
                                key={aba.valor}
                                type="button"
                                className={filtros.aba === aba.valor ? 'abas__botao abas__botao--ativa' : 'abas__botao'}
                                onClick={() => atualizar({ aba: aba.valor })}
                            >
                                {aba.rotulo}
                            </button>
                        ))}
                    </div>

                    {resumo && (
                        <p className="filtros__totais">
                            {resumo.quantidade} {resumo.quantidade === 1 ? 'movimentação' : 'movimentações'}
                            {' · '}
                            <span className="filtros__verde">{moeda(resumo.totalReceitas)}</span> em receitas
                            {' · '}
                            <span className="filtros__vermelho">{moeda(resumo.totalDespesas)}</span> em despesas
                        </p>
                    )}
                </div>
            </section>

            {carregando && <p>Carregando...</p>}
            {erro && <p className="auth__erro">{erro}</p>}

            {!carregando && !erro && (
                <section className="bloco">
                    {transacoes.length === 0 ? (
                        <p className="bloco__vazio">Nenhuma movimentação encontrada.</p>
                    ) : (
                        <div className="tabela__rolagem">
                            <table className="tabela">
                                <thead>
                                    <tr>
                                        <th>Descrição</th>
                                        <th>Categoria</th>
                                        <th>Data</th>
                                        <th className="tabela__direita">Valor</th>
                                        <th className="tabela__acoes">Ações</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {transacoes.map((t) => {
                                        const receita = t.tipo === 'RECEITA'

                                        return (
                                            <tr key={t.id}>
                                                <td>
                                                    <div className="tabela__descricao">
                                                        <span className={receita ? 'recentes__icone recentes__icone--verde' : 'recentes__icone recentes__icone--vermelho'}>
                                                            {receita ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
                                                        </span>
                                                        {t.descricao}
                                                    </div>
                                                </td>
                                                <td>
                                                    <span className="chip">{t.categoriaNome}</span>
                                                </td>
                                                <td>{dataBR(t.data)}</td>
                                                <td className="tabela__direita">
                                                    <span className={receita ? 'recentes__valor recentes__valor--verde' : 'recentes__valor recentes__valor--vermelho'}>
                                                        {receita ? '+' : '-'} {moeda(t.valor)}
                                                    </span>
                                                </td>
                                                <td className="tabela__acoes">
                                                    <button
                                                        type="button"
                                                        className="icone-botao"
                                                        onClick={() => setEmEdicao(t)}
                                                        aria-label="Editar"
                                                    >
                                                        <Pencil size={14} />
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className="icone-botao icone-botao--perigo"
                                                        onClick={() => setParaExcluir(t)}
                                                        aria-label="Excluir"
                                                    >
                                                        <Trash2 size={14} />
                                                    </button>
                                                </td>
                                            </tr>
                                        )
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>
            )}

            {(modalAberto || emEdicao) && (
                <ModalMovimentacao
                    transacao={emEdicao}
                    onFechar={fecharModal}
                    onSalvo={() => {
                        fecharModal()
                        atualizar({})
                    }}
                />
            )}

            {paraExcluir && (
                <ConfirmarExclusao
                    transacao={paraExcluir}
                    onCancelar={() => setParaExcluir(null)}
                    onExcluida={() => {
                        setParaExcluir(null)
                        atualizar({})
                    }}
                />
            )}
        </div>
    )
}

export default Movimentacoes;