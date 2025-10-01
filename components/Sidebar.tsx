export const navItems = [
    { id: 'dashboard', label: 'Home', icon: 'home' },
    { id: 'employees', label: 'Quản lý nhân viên', icon: 'badge' },
    { id: 'customers', label: 'Quản lý khách hàng', icon: 'groups' },
    { id: 'services', label: 'Quản lý dịch vụ', icon: 'medical_services' },
    { id: 'packages', label: 'Quản lý nạp tiền', icon: 'credit_card' },
    { id: 'points-vouchers', label: 'Quản lý điểm & vé', icon: 'stars' },
    { id: 'history', label: 'Lịch sử khách hàng', icon: 'history' },
    { id: 'reports', label: 'Thống kê và báo cáo', icon: 'analytics' },
    { id: 'system', label: 'Quản lý hệ thống', icon: 'settings' },
    // Hidden items for breadcrumb lookup
    { id: 'account', label: 'Thông tin tài khoản' },
    { id: 'changePassword', label: 'Đổi mật khẩu' },
];

export const Sidebar = ({ activeView, onNavigate, isSidebarOpen }) => (
    <aside className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
      <div className="sidebar-header">
        <div className="logo-container">
            <svg className="logo-svg" viewBox="0 0 84 94" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M42 0L2 15.8235V57.3529C2 78.4118 42 94 42 94C42 94 82 78.4118 82 57.3529V15.8235L42 0Z" fill="#6A7047"/>
              <path d="M42 6.33333C48.2424 6.33333 52.8889 10.98 52.8889 17.2222C52.8889 23.4644 48.2424 28.1111 42 28.1111C35.7576 28.1111 31.1111 23.4644 31.1111 17.2222C31.1111 10.98 35.7576 6.33333 42 6.33333Z" fill="#FDFBFB"/>
              <path d="M57.6667 43.1111C57.6667 54.3333 49.3333 72.8889 42 72.8889C34.6667 72.8889 26.3333 54.3333 26.3333 43.1111C26.3333 31.8889 34.6667 34.4444 42 34.4444C49.3333 34.4444 57.6667 31.8889 57.6667 43.1111Z" fill="#FDFBFB"/>
            </svg>
            <h1 className="logo-title">THERAPIST</h1>
        </div>
      </div>
      <nav>
        <ul className="nav-list">
          {navItems.filter(item => item.icon).map(item => (
            <li key={item.id}>
              <a
                href="#"
                className={`nav-item ${activeView === item.id ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                aria-current={activeView === item.id ? 'page' : undefined}
              >
                <span className="material-symbols-outlined">{item.icon}</span>
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
);