import { useState, useEffect, useRef } from 'react';

export const UserProfile = ({ onLogout, onNavigate }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    const toggleDropdown = () => setIsOpen(!isOpen);
    
    const handleNavigation = (view) => {
        onNavigate(view);
        setIsOpen(false);
    }

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [dropdownRef]);

    return (
        <div className="user-profile-container" ref={dropdownRef}>
            <button className="user-profile-trigger" onClick={toggleDropdown} aria-haspopup="true" aria-expanded={isOpen}>
                <div className="user-info">
                    <span className="user-code">NV001</span>
                    <span className="user-name">Tên Nhân Viên</span>
                </div>
                <span className="material-symbols-outlined dropdown-arrow">
                    {isOpen ? 'arrow_drop_up' : 'arrow_drop_down'}
                </span>
            </button>
            {isOpen && (
                <div className="user-profile-dropdown">
                    <div className="dropdown-section user-details">
                        <div className="user-info">
                             <span className="user-code">Mã nhân viên</span>
                            <span className="user-name">Tên nhân viên</span>
                        </div>
                    </div>
                    <div className="dropdown-section actions">
                        <button onClick={() => handleNavigation('account')} className="dropdown-item">
                            <span className="material-symbols-outlined">account_circle</span>
                            <span>Thông tin tài khoản</span>
                        </button>
                        <button onClick={() => handleNavigation('changePassword')} className="dropdown-item">
                            <span className="material-symbols-outlined">password</span>
                            <span>Đổi mật khẩu</span>
                        </button>
                    </div>
                    <div className="dropdown-section">
                        <button onClick={onLogout} className="dropdown-item logout-action">
                            <span className="material-symbols-outlined">logout</span>
                            <span>Đăng xuất</span>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};