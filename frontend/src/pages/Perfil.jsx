import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { atualizarNome } from '../services/perfilService';
import { iniciais } from '../utils/formatar';
import ModalEmail from '../components/modalEmail';
import AlterarSenha from '../components/AlterarSenha';
import { LogOut } from 'lucide-react';
import './Perfil.css';

function Perfil() {
    const { usuario, atualizarUsuario, sair } = useAuth()

    const [nome, setNome] = useState(usuario.nome)
    const [modalEmail, setModalEmail] = useState(false);
    const [erro, setErro] = useState('')
    const [sucesso, setSucesso] = useState('')
    const [salvando, setSalvando] = useState(false)

    const semMudanca = nome.trim() === usuario.nome

    function aoDigitar(valor) {
        setNome(valor)
        setErro('')
        setSucesso('')
    }

    async function aoSalvar(evento) {
        evento.preventDefault()
        setErro('')
        setSucesso('')
        setSalvando(true)

        try {
            const atualizado = await atualizarNome(nome)
            atualizarUsuario(atualizado)
            setNome(atualizado.nome)
            setSucesso('Nome atualizado com sucesso.')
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
        <div>
            <header className="pagina__topo">
                <div>
                    <h1 className="pagina__titulo">Meu perfil</h1>
                    <p className="pagina__subtitulo">Gerencie os dados da sua conta</p>
                </div>
            </header>

            <div className="perfil">
                <section className="bloco perfil__cabecalho">
                    <span className="perfil__avatar">{iniciais(usuario.nome)}</span>
                    <div>
                        <strong className="perfil__nome">{usuario.nome}</strong>
                        <p className="perfil__email">{usuario.email}</p>
                    </div>
                </section>

                <section className="bloco">
                    <h2 className="bloco__titulo">Dados pessoais</h2>

                    <form className="perfil__form" onSubmit={aoSalvar}>
                        <div className="perfil__campo">
                            <label htmlFor="nome">Nome completo</label>
                            <input
                                id="nome"
                                type="text"
                                value={nome}
                                onChange={(e) => aoDigitar(e.target.value)}
                                required
                            />
                        </div>

                        <div className="perfil__campo">
                            <label htmlFor="email">E-mail</label>
                            <div className="perfil__email-linha">
                                <input id="email" type="email" value={usuario.email} disabled />
                                <button
                                    type="button"
                                    className="botao botao--claro perfil__alterar"
                                    onClick={() => setModalEmail(true)}
                                >
                                    Alterar
                                </button>
                            </div>
                        </div>

                        {erro && <p className="auth__erro">{erro}</p>}
                        {sucesso && <p className="auth__sucesso perfil__sucesso">{sucesso}</p>}

                        <button
                            type="submit"
                            className="botao botao--escuro perfil__botao"
                            disabled={salvando || semMudanca}
                        >
                            {salvando ? 'Salvando...' : 'Salvar nome'}
                        </button>
                    </form>
                </section>

                <AlterarSenha />

                <button type="button" className="perfil__sair" onClick={sair}>
                    <LogOut size={16} />
                    Sair da conta
                </button>
            </div>
            {modalEmail && (
                <ModalEmail
                    onFechar={() => setModalEmail(false)}
                    onSalvo={() => {
                        setModalEmail(false)
                        setErro('')
                        setSucesso('E-mail atualizado com sucesso.')
                    }}
                />
            )}
        </div>
    )
}

export default Perfil;