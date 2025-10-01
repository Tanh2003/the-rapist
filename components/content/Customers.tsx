import { useState, useMemo, useEffect } from 'react';
import { Modal } from '../Modal';
import { CustomerForm } from '../CustomerForm';

const customersData = [
  { id: 1, name: 'Nguyễn Thị Lan', avatar: 'https://i.pravatar.cc/150?u=c1', code: 'KH001', email: 'lan.nguyen@example.com', phone: '0901112233', status: 'VIP', joinDate: '2023-01-15', points: 2580 },
  { id: 2, name: 'Trần Văn Bình', avatar: 'https://i.pravatar.cc/150?u=c2', code: 'KH002', email: 'binh.tran@example.com', phone: '0912223344', status: 'Thường', joinDate: '2022-11-02', points: 850 },
  { id: 3, name: 'Lê Thị Mai', avatar: 'https://i.pravatar.cc/150?u=c3', code: 'KH003', email: 'mai.le@example.com', phone: '0983334455', status: 'Thường', joinDate: '2023-09-10', points: 420 },
  { id: 4, name: 'Phạm Văn Dũng', avatar: 'https://i.pravatar.cc/150?u=c4', code: 'KH004', email: 'dung.pham@example.com', phone: '0934445566', status: 'Mới', joinDate: '2024-03-01', points: 50 },
  { id: 5, name: 'Hoàng Thị Thu', avatar: 'https://i.pravatar.cc/150?u=c5', code: 'KH005', email: 'thu.hoang@example.com', phone: '0945556677', status: 'VIP', joinDate: '2021-07-18', points: 3120 },
];

export const Customers = () => {
    const [customers, setCustomers] = useState(customersData);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [sortBy, setSortBy] = useState('name_asc');
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState('add'); // 'add', 'edit', 'delete'
    const [selectedCustomer, setSelectedCustomer] = useState(null);

    const statuses = ['VIP', 'Thường', 'Mới'];

    const filteredAndSortedCustomers = useMemo(() => {
        let result = customers
            .filter(cust => cust.name.toLowerCase().includes(searchTerm.toLowerCase()))
            .filter(cust => statusFilter === 'all' || cust.status === statusFilter);

        const [key, order] = sortBy.split('_');
        result.sort((a, b) => {
            if (a[key] < b[key]) return order === 'asc' ? -1 : 1;
            if (a[key] > b[key]) return order === 'asc' ? 1 : -1;
            return 0;
        });
        return result;
    }, [customers, searchTerm, statusFilter, sortBy]);

    const paginatedCustomers = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        return filteredAndSortedCustomers.slice(startIndex, startIndex + itemsPerPage);
    }, [filteredAndSortedCustomers, currentPage, itemsPerPage]);

    const totalPages = Math.ceil(filteredAndSortedCustomers.length / itemsPerPage);

    const handleOpenModal = (mode, customer = null) => {
        setModalMode(mode);
        setSelectedCustomer(customer);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedCustomer(null);
    };

    const handleSaveCustomer = (customerData) => {
        if (modalMode === 'add') {
            const newCustomer = { 
                ...customerData, 
                id: Date.now(), // simple id generation
                code: `KH${String(customers.length + 1).padStart(3, '0')}`,
                avatar: `https://i.pravatar.cc/150?u=c${Date.now()}`,
                joinDate: new Date().toISOString().split('T')[0],
                points: customerData.points || 0
            };
            setCustomers([...customers, newCustomer]);
        } else {
            setCustomers(customers.map(cust => cust.id === customerData.id ? { ...cust, ...customerData } : cust));
        }
        handleCloseModal();
    };

    const handleDeleteCustomer = () => {
        setCustomers(customers.filter(cust => cust.id !== selectedCustomer.id));
        handleCloseModal();
    };

    useEffect(() => {
      if (isModalOpen) {
        document.body.classList.add('modal-open');
      } else {
        document.body.classList.remove('modal-open');
      }
    }, [isModalOpen]);

    const getStatusBadgeClass = (status) => {
        switch(status) {
            case 'VIP': return 'status-badge-vip';
            case 'Thường': return 'status-badge-regular';
            case 'Mới': return 'status-badge-new';
            default: return '';
        }
    }

    return (
        <>
            <div className="page-header">
                <h2>Quản lý khách hàng</h2>
            </div>
            <div className="page-container">
                <div className="toolbar">
                    <div className="toolbar-left">
                         <div className="search-wrapper">
                            <span className="material-symbols-outlined icon">search</span>
                            <input
                                type="text"
                                className="search-input"
                                placeholder="Tìm kiếm khách hàng..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <select className="filter-select" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
                            <option value="all">Tất cả trạng thái</option>
                            {statuses.map(status => <option key={status} value={status}>{status}</option>)}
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
                            Thêm khách hàng
                        </button>
                    </div>
                </div>

                <div className="employee-table-wrapper">
                    <table className="employee-table">
                        <thead>
                            <tr>
                                <th>Tên khách hàng</th>
                                <th>Liên hệ</th>
                                <th>Điểm tích lũy</th>
                                <th>Trạng thái</th>
                                <th>Hành động</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedCustomers.map(cust => (
                                <tr key={cust.id}>
                                    <td>
                                        <div className="user-cell">
                                            <img src={cust.avatar} alt={cust.name} className="user-avatar" />
                                            <div className="user-cell-info">
                                                <span className="name">{cust.name}</span>
                                                <span className="code">{cust.code}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <div className="user-cell-info">
                                            <span>{cust.email}</span>
                                            <span className="code">{cust.phone}</span>
                                        </div>
                                    </td>
                                    <td>{cust.points.toLocaleString('vi-VN')}</td>
                                    <td>
                                        <span className={`status-badge ${getStatusBadgeClass(cust.status)}`}>
                                            {cust.status}
                                        </span>
                                    </td>
                                    <td className="table-actions">
                                        <button onClick={() => handleOpenModal('edit', cust)} aria-label={`Sửa ${cust.name}`}>
                                            <span className="material-symbols-outlined">edit</span>
                                        </button>
                                        <button className="delete" onClick={() => handleOpenModal('delete', cust)} aria-label={`Xóa ${cust.name}`}>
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
                        Hiển thị {paginatedCustomers.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0}-
                        {Math.min(currentPage * itemsPerPage, filteredAndSortedCustomers.length)} trên {filteredAndSortedCustomers.length}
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
                        modalMode === 'add' ? 'Thêm khách hàng mới' :
                        modalMode === 'edit' ? 'Chỉnh sửa thông tin khách hàng' : 'Xác nhận xóa'
                    }
                 >
                    {modalMode === 'add' || modalMode === 'edit' ? (
                        <CustomerForm 
                            customer={selectedCustomer} 
                            onSave={handleSaveCustomer} 
                            onCancel={handleCloseModal}
                        />
                    ) : (
                        <div className="confirm-delete">
                            <p>Bạn có chắc chắn muốn xóa khách hàng <strong>{selectedCustomer?.name}</strong>? Hành động này không thể hoàn tác.</p>
                            <div className="modal-footer">
                                <button className="action-button secondary" onClick={handleCloseModal}>Hủy</button>
                                <button className="action-button primary" style={{backgroundColor: 'var(--red)'}} onClick={handleDeleteCustomer}>Xóa</button>
                            </div>
                        </div>
                    )}
                 </Modal>
            )}
        </>
    );
};