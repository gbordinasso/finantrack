import { useState } from 'react';
import { excluirTransacao } from '../services/transacaoService';
import './Modal.css';

function ConfirmarExclusao({ transacao, onCancelar, onExcluida }) {
    const [erro, setErro] = useState('')
    const [excluindo, setExcluindo] = useState(false)

    async function confirmar() {
        setErro('')
        setExcluindo(true)

        try {
            await excluirTransacao(transacao.id)
            onExcluida()
        } catch (e) {
            setErro(e.response ? e.response.data.mensagem : 'Não foi possível conectar ao servidor.')
            setExcluindo(false)
        }
    }

    return (
        <div
            className="modal__fundo"
            onClick={(e) => e.target === e.currentTarget && onCancelar()}
        >
            <div className="modal modal--pequeno">
                <h2 className="modal__titulo">Excluir movimentação?</h2>
                <p className="modal__subtitulo">
                    “{transacao.descricao}” será removida. Essa ação não pode ser desfeita.
                </p>

                {erro && <p className="auth__erro modal__erro">{erro}</p>}

                <div className="modal__acoes">
                    <button type="button" className="botao botao--claro" onClick={onCancelar}>
                        Cancelar
                    </button>
                    <button
                        type="button"
                        className="botao botao--perigo"
                        onClick={confirmar}
                        disabled={excluindo}
                    >
                        {excluindo ? 'Excluindo...' : 'Excluir'}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ConfirmarExclusao;