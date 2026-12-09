import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Eye, EyeOff, Check } from 'lucide-react';
import AuthLayout from '../components/AuthLayout';
import { cadastrar } from '../services/authService';

function PainelCadastro() {
    const beneficios = [
        'Cadastre receitas e despesas',
        'Acompanhe seu saldo em tempo real',
        'Veja todas as suas movimentações',
    ]

    return (
        <>
            <h1>Comece a controlar seu dinheiro hoje.</h1>

            <ul className="beneficios">
                {beneficios.map((texto) => (
                    <li key={texto}>
                        <span className="beneficios__icone">
                            <Check size={12} />
                        </span>
                        {texto}
                    </li>
                ))}
            </ul>
        </>
    )
}

function Cadastro() {
    const navigate = useNavigate()

    const [nome, setNome] = useState('')
    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const [confirmarSenha, setConfirmarSenha] = useState('')
    const [mostrarSenha, setMostrarSenha] = useState(false)
    const [mostrarConfirmar, setMostrarConfirmar] = useState(false)
    const [erro, setErro] = useState('')
    const [carregando, setCarregando] = useState(false)

    async function aoEnviar(evento) {
        evento.preventDefault()
        setErro('')

        if (senha.length < 8) {
            setErro('A senha deve ter no mínimo 8 caracteres')
            return
        }

        if (senha !== confirmarSenha) {
            setErro('As senhas não coincidem')
            return
        }

        setCarregando(true)

        try {
            await cadastrar(nome, email, senha)
            navigate('/login', { 
                state: { cadastrado: true } })
        } catch (e) {
            if (e.response) {
                const campos = e.response.data.campos
                setErro(campos ? Object.values(campos)[0] : e.response.data.mensagem)
            } else {
                setErro('Não foi possível conectar ao servidor.')
            }
        } finally {
            setCarregando(false)
        }
    }

    return (
        <AuthLayout painel={<PainelCadastro />}>
            <h2 className="auth__titulo">Crie sua conta</h2>
            <p className="auth__subtitulo">Leva menos de um minuto.</p>

            <form className="auth__form" onSubmit={aoEnviar}>
                <div className="campo">
                    <label htmlFor="nome">Nome completo</label>
                    <div className="campo__entrada">
                        <User size={16} />
                        <input
                            id="nome"
                            type="text"
                            placeholder="Gustavo"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            required
                        />
                    </div>
                </div>

                <div className="campo">
                    <label htmlFor="email">E-mail</label>
                    <div className="campo__entrada">
                        <Mail size={16} />
                        <input
                            id="email"
                            type="email"
                            placeholder="voce@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                </div>

                <div className="campo">
                    <label htmlFor="senha">Senha</label>
                    <div className="campo__entrada">
                        <Lock size={16} />
                        <input
                            id="senha"
                            type={mostrarSenha ? 'text' : 'password'}
                            placeholder="Mínimo 8 caracteres"
                            value={senha}
                            onChange={(e) => setSenha(e.target.value)}
                            required
                        />
                        <button
                            type="button"
                            className="campo__olho"
                            onClick={() => setMostrarSenha(!mostrarSenha)}
                            aria-label="Mostrar ou ocultar senha"
                        >
                            {mostrarSenha ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                    </div>
                </div>

                <div className="campo">
                    <label htmlFor="confirmarSenha">Confirmar senha</label>
                    <div className="campo__entrada">
                        <Lock size={16} />
                        <input
                            id="confirmarSenha"
                            type={mostrarConfirmar ? 'text' : 'password'}
                            placeholder="Repita a senha"
                            value={confirmarSenha}
                            onChange={(e) => setConfirmarSenha(e.target.value)}
                            required
                        />
                        <button
                            type="button"
                            className="campo__olho"
                            onClick={() => setMostrarConfirmar(!mostrarConfirmar)}
                            aria-label="Mostrar ou ocultar senha"
                        >
                            {mostrarConfirmar ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                    </div>
                </div>

                {erro && <p className="auth__erro">{erro}</p>}

                <button type="submit" className="botao botao--escuro" disabled={carregando}>
                    {carregando ? 'Criando conta...' : 'Criar conta'}
                </button>

                <div className="auth__divisor">ou</div>

                <button type="button" className="botao botao--claro" disabled title="Em breve">
                    Cadastrar com Google
                </button>
            </form>

            <p className="auth__troca">
                Já tem uma conta? <Link to="/login" className="auth__link">Voltar ao login</Link>
            </p>
        </AuthLayout>
    )
}

export default Cadastro;