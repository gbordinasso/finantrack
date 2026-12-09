import { useAuth } from '../context/AuthContext'

function Dashboard() {
    const { usuario, sair } = useAuth()

    return (
        <div>
            <h1>Olá, {usuario.nome}!</h1>
            <button onClick={sair}>Sair</button>
        </div>
    )
}

export default Dashboard