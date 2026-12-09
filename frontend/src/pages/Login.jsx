import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowUp, ArrowDown } from 'lucide-react';
import AuthLayout from '../components/AuthLayout';
import { useAuth } from '../context/AuthContext';

function PainelLogin() {
    return (
        <>
            <h1>Suas finanças, simples e sob controle.</h1>
            <p>Registre receitas e despesas e acompanhe seu saldo em um só lugar.</p>

            <div className="resumo-demo">
                <small>Saldo atual</small>
                <strong>R$ 4.826,50</strong>
                <div className="resumo-demo__linha">
                    <span className="resumo-demo__entrada">
                        <ArrowUp size={12} /> R$ 7.200,00
                    </span>
                    <span className="resumo-demo__saida">
                        <ArrowDown size={12} /> R$ 2.373,50
                    </span>
                </div>
            </div>
        </>
    )
}

function Login() {
    const { entrar } = useAuth()
    const navigate = useNavigate()
    const location = useLocation();

    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const [mostrarSenha, setMostrarSenha] = useState(false)
    const [erro, setErro] = useState('')
    const [carregando, setCarregando] = useState(false)

    async function aoEnviar(evento) {
        evento.preventDefault()
        setErro('')
        setCarregando(true)

        try {
            await entrar(email, senha)
            navigate('/')
        } catch (e) {
            if (e.response) {
                setErro(e.response.data.mensagem)
            } else {
                setErro('Não foi possível conectar ao servidor.')
            }
        } finally {
            setCarregando(false)
        }
    }

    return (
        <AuthLayout painel={<PainelLogin />}>
            <h2 className="auth__titulo">Bem-vindo de volta!</h2>
            <p className="auth__subtitulo">Entre na sua conta para continuar.</p>
            {location.state?.cadastrado && (
                <p className="auth__sucesso">Conta criada com sucesso! Faça login para continuar.</p>
            )}

            <form className="auth__form" onSubmit={aoEnviar}>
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
                    <div className="campo__topo">
                        <label htmlFor="senha">Senha</label>
                        <span className="auth__link auth__link--desativado">
                            Esqueceu sua senha?
                        </span>
                    </div>
                    <div className="campo__entrada">
                        <Lock size={16} />
                        <input
                            id="senha"
                            type={mostrarSenha ? 'text' : 'password'}
                            placeholder="••••••••"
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

                {erro && <p className="auth__erro">{erro}</p>}

                <button type="submit" className="botao botao--escuro" disabled={carregando}>
                    {carregando ? 'Entrando...' : 'Entrar'}
                </button>

                <div className="auth__divisor">ou</div>

                <button type="button" className="botao botao--claro" disabled title="Em breve">
                    Continuar com Google
                </button>
            </form>

            <p className="auth__troca">
                Não tem uma conta? <Link to="/cadastro" className="auth__link">Criar conta</Link>
            </p>
        </AuthLayout>
    )
}

export default Login;