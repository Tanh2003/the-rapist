import { useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { Header } from '../components/Header';
import { MainContent } from '../components/MainContent';


export const DashboardPage = ({ onLogout }) => {
    const [activeView, setActiveView] = useState('dashboard');
    const [isSidebarOpen, setSidebarOpen] = useState(false);

    const handleNavigate = (view) => {
      setActiveView(view);
      if (window.innerWidth < 992) {
          setSidebarOpen(false);
      }
    };
    
    const toggleSidebar = () => {
        setSidebarOpen(!isSidebarOpen);
    }

    return (
        <div className="dashboard-layout">
            <Sidebar activeView={activeView} onNavigate={handleNavigate} isSidebarOpen={isSidebarOpen} />
            <div className={`sidebar-overlay ${isSidebarOpen ? 'open' : ''}`} onClick={toggleSidebar}></div>
            <div className="content-wrapper">
                <Header 
                    onLogout={onLogout} 
                    toggleSidebar={toggleSidebar} 
                    activeView={activeView}
                    onNavigate={handleNavigate}
                />
                <main className="main-content">
                    <MainContent activeView={activeView} />
                </main>
            </div>
        </div>
    );
};