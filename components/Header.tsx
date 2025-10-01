import { UserProfile } from './UserProfile';
import { Breadcrumb } from './Breadcrumb';
import { Clock } from './Clock';
import { LanguageSwitcher } from './LanguageSwitcher';

export const Header = ({ onLogout, toggleSidebar, activeView, onNavigate }) => {
    return (
        <header className="main-header">
            <div className="header-left">
                <button className="menu-toggle" onClick={toggleSidebar} aria-label="Toggle Menu">
                    <span className="material-symbols-outlined">menu</span>
                </button>
                <Breadcrumb activeView={activeView} onNavigate={onNavigate} />
            </div>
            <div className="header-right">
                <LanguageSwitcher />
                <Clock />
                <UserProfile onLogout={onLogout} onNavigate={onNavigate} />
            </div>
        </header>
    );
};