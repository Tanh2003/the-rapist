import { useState, useMemo, useEffect } from 'react';
import { Modal } from '../Modal';
import { EmployeeForm } from '../EmployeeForm';
import { useLanguage } from '../../contexts/LanguageContext';

const createEmployeesData = (t) => [
  { id: 1, name: 'Tanaka Taro', avatar: 'https://i.pravatar.cc/150?u=1', code: 'NV001', email: 'tanaka.taro@example.com', phone: '090-1234-5678', roleKey: 'admin', status: 'active', joinDate: '2023-08-15' },
  { id: 2, name: 'Sato Hanako', avatar: 'https://i.pravatar.cc/150?u=2', code: 'NV002', email: 'sato.hanako@example.com', phone: '090-2345-6789', roleKey: 'therapist', status: 'active', joinDate: '2022-11-20' },
  { id: 3, name: 'Suzuki Ichiro', avatar: 'https://i.pravatar.cc/150?u=3', code: 'NV003', email: 'suzuki.ichiro@example.com', phone: '080-3456-7890', roleKey: 'therapist', status: 'inactive', joinDate: '2023-01-10' },
  { id: 4, name: 'Takahashi Misaki', avatar: 'https://i.pravatar.cc/150?u=4', code: 'NV004', email: 'takahashi.misaki@example.com', phone: '070-4567-8901', roleKey: 'receptionist', status: 'active', joinDate: '2024-02-01' },
  { id: 5, name: 'Watanabe Kenta', avatar: 'https://i.pravatar.cc/150?u=5', code: 'NV005', email: 'watanabe.kenta@example.com', phone: '090-5678-9012', roleKey: 'therapist', status: 'active', joinDate: '2021-05-18' },
];

export const Employees = () => {
    const { t } = useLanguage();
    const [employees, setEmployees] = useState(() => createEmployeesData(t));
    const [searchTerm, setSearchTerm] = useState('');
    const [roleFilter, setRoleFilter] = useState('all');
    const [sortBy, setSortBy] = useState('name_asc');
    const [currentPage, setCurrentPage] = useState(1);
    
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState('add'); // 'add', 'edit', 'delete'
    const [selectedEmployee, setSelectedEmployee] = useState(null);

    const roleOptions = [
        { key: 'admin', label: t('roles.admin') },
        { key: 'therapist', label: t('roles.therapist') },
        { key: 'receptionist', label: t('roles.receptionist') }
    ];
    
    useEffect(() => {
        setEmployees(createEmployeesData(t));
    }, [t]);

    const filteredAndSortedEmployees = useMemo(() => {
        let result = employees
            .filter(emp => emp.name.toLowerCase().includes(searchTerm.toLowerCase()))
            .filter(emp => roleFilter === 'all' || emp.roleKey === roleFilter);

        const [key, order] = sortBy.split('_');
        result.sort((a, b) => {
            const valA = a[key]?.toLowerCase() || '';
            const valB = b[key]?.toLowerCase() || '';
            if (valA < valB) return order === 'asc' ? -1 : 1;
            if (valA > valB) return order === 'asc' ? 1 : -1;
            return 0;
        });
        return result;
    }, [employees, searchTerm, roleFilter, sortBy]);

    const itemsPerPage = 10;
    const paginatedEmployees = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        return filteredAndSortedEmployees.slice(startIndex, startIndex + itemsPerPage);
    }, [filteredAndSortedEmployees, currentPage, itemsPerPage]);

    const totalPages = Math.ceil(filteredAndSortedEmployees.length / itemsPerPage);

    const handleOpenModal = (mode, employee = null) => {
        setModalMode(mode);
        setSelectedEmployee(employee);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedEmployee(null);
    };

    const handleSaveEmployee = (employeeData) => {
        if (modalMode === 'add') {
            const newEmployee = { 
                ...employeeData, 
                id: Date.now(),
                code: `NV${String(employees.length + 1).padStart(3, '0')}`,
                avatar: `https://i.pravatar.cc/150?u=${Date.now()}`,
                joinDate: new Date().toISOString().split('T')[0]
            };
            setEmployees([...employees, newEmployee]);
        } else {
            setEmployees(employees.map(emp => emp.id === employeeData.id ? { ...emp, ...employeeData } : emp));
        }
        handleCloseModal();
    };

    const handleDeleteEmployee = () => {
        setEmployees(employees.filter(emp => emp.id !== selectedEmployee.id));
        handleCloseModal();
    };

    useEffect(() => {
      if (isModalOpen) {
        document.body.classList.add('modal-open');
      } else {
        document.body.classList.remove('modal-open');
      }
    }, [isModalOpen]);


    return (
        <>
            <div className="page-header">
                <h2>{t('employees.title')}</h2>
            </div>
            <div className="page-container">
                <div className="toolbar">
                    <div className="toolbar-left">
                         <div className="search-wrapper">
                            <span className="material-symbols-outlined icon">search</span>
                            <input
                                type="text"
                                className="search-input"
                                placeholder={t('employees.searchPlaceholder')}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <select className="filter-select" value={roleFilter} onChange={e => setRoleFilter(e.target.value)}>
                            <option value="all">{t('employees.allRoles')}</option>
                            {roleOptions.map(role => <option key={role.key} value={role.key}>{role.label}</option>)}
                        </select>
                         <select className="filter-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
                            <option value="name_asc">{t('employees.sortNameAsc')}</option>
                            <option value="name_desc">{t('employees.sortNameDesc')}</option>
                            <option value="joinDate_desc">{t('employees.sortNewest')}</option>
                            <option value="joinDate_asc">{t('employees.sortOldest')}</option>
                        </select>
                    </div>
                    <div className="toolbar-right">
                        <button className="action-button secondary">
                            <span className="material-symbols-outlined">download</span>
                            {t('common.exportCsv')}
                        </button>
                        <button className="action-button primary" onClick={() => handleOpenModal('add')}>
                             <span className="material-symbols-outlined">add</span>
                            {t('employees.addEmployee')}
                        </button>
                    </div>
                </div>

                <div className="employee-table-wrapper">
                    <table className="employee-table">
                        <thead>
                            <tr>
                                <th>{t('employees.table.staffName')}</th>
                                <th>{t('employees.table.role')}</th>
                                <th>{t('employees.table.contact')}</th>
                                <th>{t('employees.table.status')}</th>
                                <th>{t('employees.table.actions')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedEmployees.map(emp => (
                                <tr key={emp.id}>
                                    <td>
                                        <div className="user-cell">
                                            <img src={emp.avatar} alt={emp.name} className="user-avatar" />
                                            <div className="user-cell-info">
                                                <span className="name">{emp.name}</span>
                                                <span className="code">{emp.code}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td>{t(`roles.${emp.roleKey}`)}</td>
                                    <td>
                                        <div className="user-cell-info">
                                            <span>{emp.email}</span>
                                            <span className="code">{emp.phone}</span>
                                        </div>
                                    </td>
                                    <td>
                                        <span className={`status-badge ${emp.status}`}>
                                            {t(`status.${emp.status}`)}
                                        </span>
                                    </td>
                                    <td className="table-actions">
                                        <button onClick={() => handleOpenModal('edit', emp)} aria-label={t('aria.edit', { name: emp.name })}>
                                            <span className="material-symbols-outlined">edit</span>
                                        </button>
                                        <button className="delete" onClick={() => handleOpenModal('delete', emp)} aria-label={t('aria.delete', { name: emp.name })}>
                                            <span className="material-symbols-outlined">delete</span>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="pagination-controls">
                    <div className="pagination-summary">
                        {t('pagination.summary', {
                            total: filteredAndSortedEmployees.length,
                            start: paginatedEmployees.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0,
                            end: Math.min(currentPage * itemsPerPage, filteredAndSortedEmployees.length)
                        })}
                    </div>
                    <div className="pagination-nav">
                        <button onClick={() => setCurrentPage(1)} disabled={currentPage === 1}>« {t('pagination.first')}</button>
                        <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}>‹ {t('pagination.prev')}</button>
                         <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}>{t('pagination.next')} ›</button>
                         <button onClick={() => setCurrentPage(totalPages)} disabled={currentPage === totalPages}>{t('pagination.last')} »</button>
                    </div>
                </div>
            </div>

            {isModalOpen && (
                 <Modal 
                    isOpen={isModalOpen} 
                    onClose={handleCloseModal}
                    title={
                        modalMode === 'add' ? t('employees.modal.addTitle') :
                        modalMode === 'edit' ? t('employees.modal.editTitle') : t('employees.modal.deleteTitle')
                    }
                 >
                    {modalMode === 'add' || modalMode === 'edit' ? (
                        <EmployeeForm 
                            employee={selectedEmployee} 
                            onSave={handleSaveEmployee} 
                            onCancel={handleCloseModal}
                        />
                    ) : (
                        <div className="confirm-delete">
                            <p>{t('employees.modal.deleteConfirm', { name: selectedEmployee?.name })}</p>
                            <div className="modal-footer">
                                <button className="action-button secondary" onClick={handleCloseModal}>{t('common.cancel')}</button>
                                <button className="action-button primary" style={{backgroundColor: 'var(--red)'}} onClick={handleDeleteEmployee}>{t('common.delete')}</button>
                            </div>
                        </div>
                    )}
                 </Modal>
            )}
        </>
    );
};