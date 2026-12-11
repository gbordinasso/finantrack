import { useEffect, useState } from 'react';
import { ArrowUp, ArrowDown, Wallet, CalendarDays, Plus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { buscarDashboard } from '../services/dashboardService';
import { moeda, mesAtual, mesPorExtenso, dataCurta } from '../utils/formatar';
import IconeCategoria from '../components/IconeCategoria';
import ModalMovimentacao from '../components/ModalMovimentacao';
import { Link } from 'react-router-dom';
import './Dashboard.css';

function Dashboard() {
    const { usuario } = useAuth()
    const [mes, setMes] = useState(mesAtual())
    const [dados, setDados] = useState(null)
    const [modalAberto, setModalAberto] = useState(false);
    const [versao, setVersao] = useState(0);
    const [erro, setErro] = useState('')
    const [carregando, setCarregando] = useState(true)

    useEffect(() => {
        buscarDashboard(mes)
            .then((resposta) => setDados(resposta))
            .catch((e) => {
                setErro(e.response ? e.response.data.mensagem : 'Não foi possível conectar ao servidor.')
            })
            .finally(() => setCarregando(false))
    }, [mes, versao])

    function trocarMes(novoMes) {
        if (!novoMes) return
        setCarregando(true)
        setErro('')
        setMes(novoMes)
    }

    const primeiroNome = usuario.nome.split(' ')[0]

    return (
        <div>
            <header className="pagina__topo">
                <div>
                    <h1 className="pagina__titulo">Olá, {primeiroNome}!</h1>
                    <p className="pagina__subtitulo">Confira seu resumo financeiro</p>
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

            {carregando && <p>Carregando...</p>}
            {erro && <p className="auth__erro">{erro}</p>}

            {dados && (
                <>
                    <section className="cards">
                        <div className="card card--escuro">
                            <div className="card__topo">
                                <span>Saldo atual</span>
                                <span className="card__icone card__icone--escuro">
                                    <Wallet size={14} />
                                </span>
                            </div>
                            <strong className="card__valor">{moeda(dados.geral.saldoAtual)}</strong>
                        </div>

                        <div className="card">
                            <div className="card__topo">
                                <span>Total de receitas</span>
                                <span className="card__icone card__icone--verde">
                                    <ArrowUp size={14} />
                                </span>
                            </div>
                            <strong className="card__valor card__valor--verde">
                                {moeda(dados.geral.totalReceitas)}
                            </strong>
                        </div>

                        <div className="card">
                            <div className="card__topo">
                                <span>Total de despesas</span>
                                <span className="card__icone card__icone--vermelho">
                                    <ArrowDown size={14} />
                                </span>
                            </div>
                            <strong className="card__valor card__valor--vermelho">
                                {moeda(dados.geral.totalDespesas)}
                            </strong>
                        </div>
                    </section>

                    <section className="bloco">
                        <div className="bloco__topo">
                            <div>
                                <h2 className="bloco__titulo">Resumo do mês</h2>
                                <p className="bloco__subtitulo">Receitas e despesas do mês de referência</p>
                            </div>

                            <label className="seletor-mes">
                                <CalendarDays size={14} />
                                <input
                                    type="month"
                                    value={mes}
                                    onChange={(e) => trocarMes(e.target.value)}
                                />
                            </label>
                        </div>

                        <div className="resumo-mes">
                            <div className="resumo-mes__item resumo-mes__item--verde">
                                <small>Receitas do mês</small>
                                <strong>{moeda(dados.mes.receitasMes)}</strong>
                            </div>
                            <div className="resumo-mes__item resumo-mes__item--vermelho">
                                <small>Despesas do mês</small>
                                <strong>{moeda(dados.mes.despesasMes)}</strong>
                            </div>
                            <div className="resumo-mes__item resumo-mes__item--neutro">
                                <small>Saldo do mês</small>
                                <strong>{moeda(dados.mes.saldoMes)}</strong>
                            </div>
                        </div>
                    </section>

                    <section className="bloco">
                        <div className="bloco__topo">
                            <div>
                                <h2 className="bloco__titulo">Gastos por categoria</h2>
                                <p className="bloco__subtitulo">{mesPorExtenso(mes)}</p>
                            </div>
                        </div>

                        <ul className="gastos">
                            {dados.gastosPorCategoria.map((categoria) => (
                                <li key={categoria.categoriaId} className="gastos__item">
                                    <div className="gastos__linha">
                                        <span className="gastos__nome">
                                            <span className="gastos__icone">
                                                <IconeCategoria nome={categoria.icone} />
                                            </span>
                                            {categoria.nome}
                                        </span>

                                        <span className="gastos__valor">
                                            <strong>{moeda(categoria.total)}</strong>
                                            <small>{categoria.percentual}%</small>
                                        </span>
                                    </div>

                                    <div className="gastos__trilho">
                                        <div
                                            className="gastos__barra"
                                            style={{ width: `${categoria.percentual}%` }}
                                        />
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section className="bloco">
                        <div className="bloco__topo">
                            <h2 className="bloco__titulo">Movimentações recentes</h2>
                            <Link to="/movimentacoes" className="auth__link">Ver todas</Link>
                        </div>

                        {dados.recentes.length === 0 ? (
                            <p className="bloco__vazio">Nenhuma movimentação ainda.</p>
                        ) : (
                            <ul className="recentes">
                                {dados.recentes.map((t) => (
                                    <li key={t.id} className="recentes__item">
                                        <span
                                            className={
                                                t.tipo === 'RECEITA'
                                                    ? 'recentes__icone recentes__icone--verde'
                                                    : 'recentes__icone recentes__icone--vermelho'
                                            }
                                        >
                                            {t.tipo === 'RECEITA' ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
                                        </span>

                                        <div className="recentes__texto">
                                            <strong>{t.descricao}</strong>
                                            <small>{t.categoriaNome} · {dataCurta(t.data)}</small>
                                        </div>

                                        <span
                                            className={
                                                t.tipo === 'RECEITA'
                                                    ? 'recentes__valor recentes__valor--verde'
                                                    : 'recentes__valor recentes__valor--vermelho'
                                            }
                                        >
                                            {t.tipo === 'RECEITA' ? '+ ' : '- '}
                                            {moeda(t.valor)}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>
                </>
            )}

            {modalAberto && (
                <ModalMovimentacao
                    onFechar={() => setModalAberto(false)}
                    onSalvo={() => {
                        setModalAberto(false)
                        setErro('')
                        setVersao(versao + 1)
                    }}
                />
            )}
        </div>
    )
}

export default Dashboard;