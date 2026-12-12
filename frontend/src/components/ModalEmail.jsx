import { useState } from 'react';
import { X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { alterarEmail } from '../services/perfilService';
import './Modal.css';

function ModalEmail({ onFechar, onSalvo }) {
    const { atualizarUsuario } = useAuth()

    const [novoEmail, setNovoEmail] = useState('')
    const [senhaAtual, setSenhaAtual] = useState('')
    const [erro, setErro] = useState('')
    const [salvando, setSalvando] = useState(false)

    async function aoEnviar(evento) {
        evento.preventDefault()
        setErro('')
        setSalvando(true)

        try {
            const atualizado = await alterarEmail(novoEmail, senhaAtual)
            atualizarUsuario(atualizado)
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
            <div className="modal modal--pequeno">
                <div className="modal__topo">
                    <div>
                        <h2 className="modal__titulo">Alterar e-mail</h2>
                        <p className="modal__subtitulo">
                            Confirme sua senha atual para trocar o e-mail da conta.
                        </p>
                    </div>
                    <button type="button" className="modal__fechar" onClick={onFechar} aria-label="Fechar">
                        <X size={16} />
                    </button>
                </div>

                <form className="modal__form" onSubmit={aoEnviar}>
                    <div className="modal__campo">
                        <label htmlFor="novoEmail">Novo e-mail</label>
                        <input
                            id="novoEmail"
                            type="email"
                            placeholder="voce@email.com"
                            value={novoEmail}
                            onChange={(e) => setNovoEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="modal__campo">
                        <label htmlFor="senhaAtual">Senha atual</label>
                        <input
                            id="senhaAtual"
                            type="password"
                            autoComplete="current-password"
                            value={senhaAtual}
                            onChange={(e) => setSenhaAtual(e.target.value)}
                            required
                        />
                    </div>

                    {erro && <p className="auth__erro">{erro}</p>}

                    <div className="modal__acoes">
                        <button type="button" className="botao botao--claro" onClick={onFechar}>
                            Cancelar
                        </button>
                        <button type="submit" className="botao botao--verde" disabled={salvando}>
                            {salvando ? 'Salvando...' : 'Salvar'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default ModalEmail;