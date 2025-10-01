import { useState, useMemo, useEffect } from 'react';
import { Modal } from '../Modal';
import { EmployeeForm } from '../EmployeeForm';

const employeesData = [
  { id: 1, name: 'Nguyễn Văn An', avatar: 'https://i.pravatar.cc/150?u=1', code: 'NV001', email: 'an.nguyen@example.com', phone: '0901234567', role: 'Quản trị viên', status: 'active', joinDate: '2023-08-15' },
  { id: 2, name: 'Trần Thị Bích', avatar: 'https://i.pravatar.cc/150?u=2', code: 'NV002', email: 'bich.tran@example.com', phone: '0912345678', role: 'Therapist', status: 'active', joinDate: '2022-11-20' },
  { id: 3, name: 'Lê Minh Cường', avatar: 'https://i.pravatar.cc/150?u=3', code: 'NV003', email: 'cuong.le@example.com', phone: '0987654321', role: 'Therapist', status: 'inactive', joinDate: '2023-01-10' },
  { id: 4, name: 'Phạm Thị Dung', avatar: 'https://i.pravatar.cc/150?u=4', code: 'NV004', email: 'dung.pham@example.com', phone: '0934567890', role: 'Lễ tân', status: 'active', joinDate: '2024-02-01' },
  { id: 5, name: 'Hoàng Văn Em', avatar: 'https://i.pravatar.cc/150?u=5', code: 'NV005', email: 'em.hoang@example.com', phone: '0945678901', role: 'Therapist', status: 'active', joinDate: '2021-05-18' },
];

export const Employees = () => {
    const [employees, setEmployees] = useState(employeesData);
    const [searchTerm, setSearchTerm] = useState('');
    const [roleFilter, setRoleFilter] = useState('all');
    const [sortBy, setSortBy] = useState('name_asc');
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState('add'); // 'add', 'edit', 'delete'
    const [selectedEmployee, setSelectedEmployee] = useState(null);

    const roles = ['Quản trị viên', 'Therapist', 'Lễ tân'];

    const filteredAndSortedEmployees = useMemo(() => {
        let result = employees
            .filter(emp => emp.name.toLowerCase().includes(searchTerm.toLowerCase()))
            .filter(emp => roleFilter === 'all' || emp.role === roleFilter);

        const [key, order] = sortBy.split('_');
        result.sort((a, b) => {
            if (a[key] < b[key]) return order === 'asc' ? -1 : 1;
            if (a[key] > b[key]) return order === 'asc' ? 1 : -1;
            return 0;
        });
        return result;
    }, [employees, searchTerm, roleFilter, sortBy]);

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
                id: Date.now(), // simple id generation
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
                <h2>Quản lý nhân viên</h2>
            </div>
            <div className="page-container">
                <div className="toolbar">
                    <div className="toolbar-left">
                         <div className="search-wrapper">
                            <span className="material-symbols-outlined icon">search</span>
                            <input
                                type="text"
                                className="search-input"
                                placeholder="Tìm kiếm nhân viên..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <select className="filter-select" value={roleFilter} onChange={e => setRoleFilter(e.target.value)}>
                            <option value="all">Tất cả vai trò</option>
                            {roles.map(role => <option key={role} value={role}>{role}</option>)}
                        </select>
                         <select className="filter-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
                            <option value="name_asc">Sắp xếp theo tên A-Z</option>
                            <option value="name_desc">Sắp xếp theo tên Z-A</option>
                            <option value="joinDate_desc">Mới nhất</option>
                             <option value="joinDate_asc">Cũ nhất</option>
                        </select>
                    </div>
                    <div className="toolbar-right">
                        <button className="action-button secondary">
                            <span className="material-symbols-outlined">download</span>
                            Xuất CSV
                        </button>
                        <button className="action-button primary" onClick={() => handleOpenModal('add')}>
                             <span className="material-symbols-outlined">add</span>
                            Thêm nhân viên
                        </button>
                    </div>
                </div>

                <div className="employee-table-wrapper">
                    <table className="employee-table">
                        <thead>
                            <tr>
                                <th>Tên nhân viên</th>
                                <th>Vai trò</th>
                                <th>Liên hệ</th>
                                <th>Trạng thái</th>
                                <th>Hành động</th>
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
                                    <td>{emp.role}</td>
                                    <td>
                                        <div className="user-cell-info">
                                            <span>{emp.email}</span>
                                            <span className="code">{emp.phone}</span>
                                        </div>
                                    </td>
                                    <td>
                                        <span className={`status-badge ${emp.status}`}>
                                            {emp.status === 'active' ? 'Hoạt động' : 'Không hoạt động'}
                                        </span>
                                    </td>
                                    <td className="table-actions">
                                        <button onClick={() => handleOpenModal('edit', emp)} aria-label={`Sửa ${emp.name}`}>
                                            <span className="material-symbols-outlined">edit</span>
                                        </button>
                                        <button className="delete" onClick={() => handleOpenModal('delete', emp)} aria-label={`Xóa ${emp.name}`}>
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
                        Hiển thị {paginatedEmployees.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0}-
                        {Math.min(currentPage * itemsPerPage, filteredAndSortedEmployees.length)} trên {filteredAndSortedEmployees.length}
                    </div>
                    <div className="pagination-nav">
                        <button onClick={() => setCurrentPage(1)} disabled={currentPage === 1}>« Đầu</button>
                        <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}>‹ Trước</button>
                         <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}>Sau ›</button>
                         <button onClick={() => setCurrentPage(totalPages)} disabled={currentPage === totalPages}>Cuối »</button>
                    </div>
                </div>
            </div>

            {isModalOpen && (
                 <Modal 
                    isOpen={isModalOpen} 
                    onClose={handleCloseModal}
                    title={
                        modalMode === 'add' ? 'Thêm nhân viên mới' :
                        modalMode === 'edit' ? 'Chỉnh sửa thông tin nhân viên' : 'Xác nhận xóa'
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
                            <p>Bạn có chắc chắn muốn xóa nhân viên <strong>{selectedEmployee?.name}</strong>? Hành động này không thể hoàn tác.</p>
                            <div className="modal-footer">
                                <button className="action-button secondary" onClick={handleCloseModal}>Hủy</button>
                                <button className="action-button primary" style={{backgroundColor: 'var(--red)'}} onClick={handleDeleteEmployee}>Xóa</button>
                            </div>
                        </div>
                    )}
                 </Modal>
            )}
        </>
    );
};
