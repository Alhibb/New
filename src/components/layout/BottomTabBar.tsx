import { Link, useLocation } from 'react-router-dom';

export function BottomTabBar() {
    const location = useLocation();

    return (
        <nav className="bottom-tab-bar border-t border-orange-border">
            <Link to="/" className={`tab ${location.pathname === '/' ? 'active' : ''}`}>
                <i className="fa-solid fa-store"></i>
                <span>Discover</span>
            </Link>
            <Link to="/my-agents" className={`tab ${location.pathname === '/my-agents' ? 'active' : ''}`}>
                <i className="fa-solid fa-robot"></i>
                <span>My Agents</span>
            </Link>
            <Link to="/developer/submit" className="tab tab-deploy">
                <div className="fab">
                    <i className="fa-solid fa-plus"></i>
                </div>
            </Link>
            <Link to="/profile" className={`tab ${location.pathname === '/profile' ? 'active' : ''}`}>
                <i className="fa-solid fa-user"></i>
                <span>Profile</span>
            </Link>
            <button className="tab">
                <i className="fa-solid fa-wallet"></i>
                <span>Wallet</span>
            </button>
        </nav>
    );
}
