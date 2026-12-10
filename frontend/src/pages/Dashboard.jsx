import { useAuth } from '../context/AuthContext';

function Dashboard() {
    const { usuario } = useAuth()

    return <h1>Olá, {usuario.nome}!</h1>
}

export default Dashboard;