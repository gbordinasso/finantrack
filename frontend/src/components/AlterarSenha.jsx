import { useState } from 'react';
import { alterarSenha } from '../services/perfilService';

function AlterarSenha() {
    const [senhaAtual, setSenhaAtual] = useState('')
    const [novaSenha, setNovaSenha] = useState('')
    const [erro, setErro] = useState('')
    const [sucesso, setSucesso] = useState('')
    const [salvando, setSalvando] = useState(false)

    function limparMensagens() {
        setErro('')
        setSucesso('')
    }

    async function aoEnviar(evento) {
        evento.preventDefault()
        limparMensagens()
        setSalvando(true)

        try {
            await alterarSenha(senhaAtual, novaSenha)
            setSenhaAtual('')
            setNovaSenha('')
            setSucesso('Senha alterada com sucesso.')
        } catch (e) {
            if (e.response) {
                const campos = e.response.data.campos
                setErro(campos ? Object.values(campos)[0] : e.response.data.mensagem)
            } else {
                setErro('Não foi possível conectar ao servidor.')
            }
        } finally {
            setSalvando(false)
        }
    }

    return (
        <section className="bloco">
            <h2 className="bloco__titulo">Alterar senha</h2>

            <form className="perfil__form" onSubmit={aoEnviar}>
                <div className="perfil__grade">
                    <div className="perfil__campo">
                        <label htmlFor="senhaAtualPerfil">Senha atual</label>
                        <input
                            id="senhaAtualPerfil"
                            type="password"
                            autoComplete="current-password"
                            value={senhaAtual}
                            onChange={(e) => { setSenhaAtual(e.target.value); limparMensagens() }}
                            required
                        />
                    </div>

                    <div className="perfil__campo">
                        <label htmlFor="novaSenha">Nova senha</label>
                        <input
                            id="novaSenha"
                            type="password"
                            autoComplete="new-password"
                            placeholder="Mínimo 8 caracteres"
                            minLength={8}
                            value={novaSenha}
                            onChange={(e) => { setNovaSenha(e.target.value); limparMensagens() }}
                            required
                        />
                    </div>
                </div>

                {erro && <p className="auth__erro">{erro}</p>}
                {sucesso && <p className="auth__sucesso perfil__sucesso">{sucesso}</p>}

                <button
                    type="submit"
                    className="botao botao--claro perfil__botao"
                    disabled={salvando}
                >
                    {salvando ? 'Alterando...' : 'Alterar senha'}
                </button>
            </form>
        </section>
    )
}

export default AlterarSenha;