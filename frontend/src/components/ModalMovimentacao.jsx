import { useEffect, useState } from 'react';
import { X, ArrowUp, ArrowDown } from 'lucide-react';
import { listarCategorias } from '../services/categoriaService';
import { criarTransacao, editarTransacao } from '../services/transacaoService';
import { hoje } from '../utils/formatar';
import './Modal.css';

function ModalMovimentacao({ transacao, onFechar, onSalvo }) {
    const editando = Boolean(transacao)

    const [tipo, setTipo] = useState(transacao ? transacao.tipo : 'DESPESA')
    const [descricao, setDescricao] = useState(transacao ? transacao.descricao : '')
    const [valor, setValor] = useState(transacao ? String(transacao.valor) : '')
    const [data, setData] = useState(transacao ? transacao.data : hoje())
    const [categorias, setCategorias] = useState([])
    const [categoriaId, setCategoriaId] = useState('')
    const [observacao, setObservacao] = useState(transacao?.observacao ?? '')
    const [erro, setErro] = useState('')
    const [salvando, setSalvando] = useState(false)

    useEffect(() => {
        let cancelado = false

        listarCategorias(tipo)
            .then((lista) => {
                if (cancelado) return

                let opcoes = lista
                let selecionada = lista.length > 0 ? String(lista[0].id) : ''

                if (transacao && tipo === transacao.tipo) {
                    selecionada = String(transacao.categoriaId)

                    const existe = lista.some((c) => c.id === transacao.categoriaId)
                    if (!existe) {
                        opcoes = [
                            ...lista,
                            { id: transacao.categoriaId, nome: `${transacao.categoriaNome} (desativada)` },
                        ]
                    }
                }

                setCategorias(opcoes)
                setCategoriaId(selecionada)
            })
            .catch(() => {
                if (!cancelado) setErro('Não foi possível carregar as categorias.')
            })

        return () => {
            cancelado = true
        }
    }, [tipo, transacao])

    function trocarTipo(novoTipo) {
        if (novoTipo === tipo) return
        setCategorias([])
        setCategoriaId('')
        setTipo(novoTipo)
    }

    async function aoEnviar(evento) {
        evento.preventDefault()
        setErro('')
        setSalvando(true)

        const dados = {
            descricao,
            valor: Number(valor),
            tipo,
            data,
            categoriaId: Number(categoriaId),
            observacao: observacao.trim() || null,
        }

        try {
            if (editando) {
                await editarTransacao(transacao.id, dados)
            } else {
                await criarTransacao(dados)
            }
            onSalvo()
        } catch (e) {
            if (e.response) {
                const campos = e.response.data.campos
                setErro(campos ? Object.values(campos)[0] : e.response.data.mensagem)
            } else {
                setErro('Não foi possível conectar ao servidor.')
            }
            setSalvando(false)
        }
    }

    return (
        <div
            className="modal__fundo"
            onClick={(e) => e.target === e.currentTarget && onFechar()}
        >
            <div className="modal">
                <div className="modal__topo">
                    <div>
                        <h2 className="modal__titulo">
                            {editando ? 'Editar movimentação' : 'Nova movimentação'}
                        </h2>
                        <p className="modal__subtitulo">Preencha os dados abaixo.</p>
                    </div>
                    <button type="button" className="modal__fechar" onClick={onFechar} aria-label="Fechar">
                        <X size={16} />
                    </button>
                </div>

                <form className="modal__form" onSubmit={aoEnviar}>
                    <div className="toggle">
                        <button
                            type="button"
                            className={tipo === 'RECEITA' ? 'toggle__botao toggle__botao--receita' : 'toggle__botao'}
                            onClick={() => trocarTipo('RECEITA')}
                        >
                            <ArrowUp size={14} /> Receita
                        </button>
                        <button
                            type="button"
                            className={tipo === 'DESPESA' ? 'toggle__botao toggle__botao--despesa' : 'toggle__botao'}
                            onClick={() => trocarTipo('DESPESA')}
                        >
                            <ArrowDown size={14} /> Despesa
                        </button>
                    </div>

                    <div className="modal__campo">
                        <label htmlFor="descricao">Descrição</label>
                        <input
                            id="descricao"
                            type="text"
                            placeholder="Ex.: Supermercado"
                            value={descricao}
                            onChange={(e) => setDescricao(e.target.value)}
                            required
                        />
                    </div>

                    <div className="modal__grade">
                        <div className="modal__campo">
                            <label htmlFor="valor">Valor</label>
                            <div className="modal__moeda">
                                <span>R$</span>
                                <input
                                    id="valor"
                                    type="number"
                                    step="0.01"
                                    min="0.01"
                                    placeholder="0,00"
                                    value={valor}
                                    onChange={(e) => setValor(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="modal__campo">
                            <label htmlFor="data">Data</label>
                            <input
                                id="data"
                                type="date"
                                value={data}
                                onChange={(e) => setData(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="modal__campo">
                        <label htmlFor="categoria">Categoria</label>
                        <select
                            id="categoria"
                            value={categoriaId}
                            onChange={(e) => setCategoriaId(e.target.value)}
                            required
                        >
                            {categorias.map((c) => (
                                <option key={c.id} value={c.id}>
                                    {c.nome}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="modal__campo">
                        <label htmlFor="observacao">
                            Observação <small>(opcional)</small>
                        </label>
                        <textarea
                            id="observacao"
                            rows="3"
                            maxLength="500"
                            placeholder="Adicione uma nota..."
                            value={observacao}
                            onChange={(e) => setObservacao(e.target.value)}
                        />
                    </div>

                    {erro && <p className="auth__erro">{erro}</p>}

                    <div className="modal__acoes">
                        <button type="button" className="botao botao--claro" onClick={onFechar}>
                            Cancelar
                        </button>
                        <button type="submit" className="botao botao--verde" disabled={salvando || !categoriaId}>
                            {salvando ? 'Salvando...' : 'Salvar'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default ModalMovimentacao;