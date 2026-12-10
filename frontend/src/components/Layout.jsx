import { NavLink, Outlet } from 'react-router-dom';
import { Wallet, House, ArrowLeftRight, User, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Layout.css';

function Layout() {
    const { sair } = useAuth()

    return (
        <div className="layout">
            <aside className="sidebar">
                <div className="sidebar__marca">
                    <span className="sidebar__logo">
                        <Wallet size={16} />
                    </span>
                    <span className="sidebar__nome">FinanTrack</span>
                </div>

                <nav className="sidebar__menu">
                    <NavLink to="/" end className="sidebar__link">
                        <House size={16} />
                        Início
                    </NavLink>
                    <NavLink to="/movimentacoes" className="sidebar__link">
                        <ArrowLeftRight size={16} />
                        Movimentações
                    </NavLink>
                    <NavLink to="/perfil" className="sidebar__link">
                        <User size={16} />
                        Meu perfil
                    </NavLink>
                </nav>

                <button type="button" className="sidebar__sair" onClick={sair}>
                    <LogOut size={16} />
                    Sair
                </button>
            </aside>

            <main className="layout__conteudo">
                <Outlet />
            </main>
        </div>
    )
}

export default Layout;