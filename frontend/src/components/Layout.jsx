import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { Wallet, House, ArrowLeftRight, User, LogOut, Menu, X } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import './Layout.css'

function Layout() {
    const { sair } = useAuth()
    const [menuAberto, setMenuAberto] = useState(false)

    function fechar() {
        setMenuAberto(false)
    }

    return (
        <div className="layout">
            <header className="topo-mobile">
                <button
                    type="button"
                    className="topo-mobile__menu"
                    onClick={() => setMenuAberto(true)}
                    aria-label="Abrir menu"
                >
                    <Menu size={20} />
                </button>
                <span className="sidebar__logo">
                    <Wallet size={16} />
                </span>
                <span className="sidebar__nome">FinanTrack</span>
            </header>

            {menuAberto && <div className="sidebar__fundo" onClick={fechar} />}

            <aside className={menuAberto ? 'sidebar sidebar--aberta' : 'sidebar'}>
                <div className="sidebar__marca">
                    <span className="sidebar__logo">
                        <Wallet size={16} />
                    </span>
                    <span className="sidebar__nome">FinanTrack</span>
                    <button
                        type="button"
                        className="sidebar__fechar"
                        onClick={fechar}
                        aria-label="Fechar menu"
                    >
                        <X size={18} />
                    </button>
                </div>

                <nav className="sidebar__menu">
                    <NavLink to="/" end className="sidebar__link" onClick={fechar}>
                        <House size={16} />
                        Início
                    </NavLink>
                    <NavLink to="/movimentacoes" className="sidebar__link" onClick={fechar}>
                        <ArrowLeftRight size={16} />
                        Movimentações
                    </NavLink>
                    <NavLink to="/perfil" className="sidebar__link" onClick={fechar}>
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

export default Layout