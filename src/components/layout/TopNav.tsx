import { Link, useLocation } from 'react-router-dom';
import { WalletBar } from '../wallet/WalletBar';

export function TopNav() {
    const location = useLocation();

    return (
        <header className="top-nav glass">
            <div className="nav-left">
                <Link to="/" className="logo-link">
                    <i className="fa-solid fa-robot"></i>
                    AgentSphere
                </Link>
                <nav className="nav-tabs">
                    <Link to="/" className={`nav-tab ${location.pathname === '/' ? 'active' : ''}`}>Discover</Link>
                    <Link to="/my-agents" className={`nav-tab ${location.pathname === '/my-agents' ? 'active' : ''}`}>My Agents</Link>
                    <Link to="/developer/submit" className={`nav-tab ${location.pathname === '/developer/submit' ? 'active' : ''}`}>Deploy</Link>
                    <Link to="/profile" className={`nav-tab ${location.pathname === '/profile' ? 'active' : ''}`}>Profile</Link>
                </nav>
            </div>

            <div className="nav-right">
                <button className="nav-search-btn">
                    <i className="fa-solid fa-magnifying-glass"></i>
                </button>
                <WalletBar />
            </div>
        </header>
    );
}
