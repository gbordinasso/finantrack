import { Routes, Route, Navigate } from 'react-router-dom';
import RotaProtegida from './components/RotaProtegida';
import Layout from './components/Layout';
import Login from './pages/Login';
import Cadastro from './pages/Cadastro';
import Dashboard from './pages/Dashboard';
import Movimentacoes from './pages/Movimentacoes';
import Perfil from './pages/Perfil';
import RotaPublica from './components/RotaPublica';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<RotaPublica><Login/></RotaPublica>} />
      <Route path="/cadastro" element={<RotaPublica><Cadastro/></RotaPublica>} />

      <Route
        element={
          <RotaProtegida>
            <Layout />
          </RotaProtegida>
        }
      >
        <Route path="/" element={<Dashboard />} />
        <Route path="/movimentacoes" element={<Movimentacoes />} />
        <Route path="/perfil" element={<Perfil />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App;