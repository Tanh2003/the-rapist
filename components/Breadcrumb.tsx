import { navItems } from './Sidebar';

export const Breadcrumb = ({ activeView, onNavigate }) => {
    const activeItem = navItems.find(item => item.id === activeView);

    const handleHomeClick = (e) => {
        e.preventDefault();
        onNavigate('dashboard');
    }

    return (
        <nav className="breadcrumb" aria-label="breadcrumb">
            <span className="breadcrumb-item">
                <button onClick={handleHomeClick}>Home</button>
            </span>
            {activeView !== 'dashboard' && activeItem && (
                <>
                    <span className="breadcrumb-separator">/</span>
                    <span className="breadcrumb-item active" aria-current="page">
                        {activeItem.label}
                    </span>
                </>
            )}
        </nav>
    );
};