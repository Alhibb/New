import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MarketplacePage from './pages/MarketplacePage';
import AgentDetailPage from './pages/AgentDetailPage';
import SubmitAgentPage from './pages/SubmitAgentPage';
import DeveloperDashboardPage from './pages/DeveloperDashboardPage';
import MyAgentsPage from './pages/MyAgentsPage';
import ProfilePage from './pages/ProfilePage';
import { WalletGate } from './components/wallet/WalletGate';
import { TopNav } from './components/layout/TopNav';
import { BottomTabBar } from './components/layout/BottomTabBar';
import './index.css';

function App() {
    return (
        <Router>
            <div className="app-container">
                <TopNav />

                <main className="main-content">
                    <Routes>
                        <Route path="/" element={<MarketplacePage />} />
                        <Route path="/agent/:agentId" element={<AgentDetailPage />} />

                        <Route path="/developer/submit" element={
                            <WalletGate requireConnected>
                                <SubmitAgentPage />
                            </WalletGate>
                        } />

                        {/* Note: In the new design, MyAgents might replace the old Developer Dashboard, 
                            but we'll keep both routes active and merge functionality later if needed. */}
                        <Route path="/developer/dashboard" element={
                            <WalletGate requireConnected>
                                <DeveloperDashboardPage />
                            </WalletGate>
                        } />

                        <Route path="/my-agents" element={
                            <WalletGate requireConnected>
                                <MyAgentsPage />
                            </WalletGate>
                        } />

                        <Route path="/profile" element={
                            <WalletGate requireConnected>
                                <ProfilePage />
                            </WalletGate>
                        } />
                    </Routes>
                </main>

                <BottomTabBar />
            </div>
        </Router>
    );
}

export default App;
