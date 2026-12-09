import { Wallet } from 'lucide-react';
import './AuthLayout.css';

function AuthLayout({ painel, children }) {
    return (
        <div className="auth">
            <aside className="auth__lateral">
                <div className="auth__marca">
                    <span className="auth__logo">
                        <Wallet size={18} />
                    </span>
                    <span className="auth__nome">FinanTrack</span>
                </div>

                <div className="auth__painel">{painel}</div>

                <small className="auth__rodape">
                    © {new Date().getFullYear()} FinanTrack
                </small>
            </aside>

            <main className="auth__conteudo">
                <div className="auth__cartao">{children}</div>
            </main>
        </div>
    )
}

export default AuthLayout;