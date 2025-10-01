import { useState, useMemo, useEffect } from 'react';
import { Modal } from '../Modal';
import { ServiceForm } from '../ServiceForm';

const servicesData = [
  { id: 1, name: 'Massage Thái truyền thống', code: 'DV001', category: 'Massage Body', duration: 60, price: 500000, status: 'active' },
  { id: 2, name: 'Massage đá nóng', code: 'DV002', category: 'Massage Body', duration: 90, price: 750000, status: 'active' },
  { id: 3, name: 'Trị liệu Cổ-Vai-Gáy', code: 'DV003', category: 'Trị liệu chuyên sâu', duration: 45, price: 450000, status: 'active' },
  { id: 4, name: 'Massage chân thảo dược', code: 'DV004', category: 'Massage Body', duration: 60, price: 400000, status: 'inactive' },
  { id: 5, name: 'Chăm sóc da mặt chuyên sâu', code: 'DV005', category: 'Chăm sóc da', duration: 75, price: 800000, status: 'active' },
  { id: 6, name: 'Gói thư giãn toàn diện', code: 'DV006', category: 'Gói dịch vụ', duration: 120, price: 1200000, status: 'active' },
];

export const Services = () => {
    const [services, setServices] = useState(servicesData);
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('all');
    const [sortBy, setSortBy] = useState('name_asc');
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState('add'); // 'add', 'edit', 'delete'
    const [selectedService, setSelectedService] = useState(null);

    const categories = ['Massage Body', 'Trị liệu chuyên sâu', 'Chăm sóc da', 'Gói dịch vụ'];

    const filteredAndSortedServices = useMemo(() => {
        let result = services
            .filter(service => service.name.toLowerCase().includes(searchTerm.toLowerCase()))
            .filter(service => categoryFilter === 'all' || service.category === categoryFilter);

        const [key, order] = sortBy.split('_');
        result.sort((a, b) => {
            if (a[key] < b[key]) return order === 'asc' ? -1 : 1;
            if (a[key] > b[key]) return order === 'asc' ? 1 : -1;
            return 0;
        });
        return result;
    }, [services, searchTerm, categoryFilter, sortBy]);

    const paginatedServices = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        return filteredAndSortedServices.slice(startIndex, startIndex + itemsPerPage);
    }, [filteredAndSortedServices, currentPage, itemsPerPage]);

    const totalPages = Math.ceil(filteredAndSortedServices.length / itemsPerPage);

    const handleOpenModal = (mode, service = null) => {
        setModalMode(mode);
        setSelectedService(service);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedService(null);
    };

    const handleSaveService = (serviceData) => {
        if (modalMode === 'add') {
            const newService = { 
                ...serviceData, 
                id: Date.now(),
                code: `DV${String(services.length + 1).padStart(3, '0')}`,
            };
            setServices([...services, newService]);
        } else {
            setServices(services.map(s => s.id === serviceData.id ? { ...s, ...serviceData } : s));
        }
        handleCloseModal();
    };

    const handleDeleteService = () => {
        setServices(services.filter(s => s.id !== selectedService.id));
        handleCloseModal();
    };

    useEffect(() => {
      if (isModalOpen) {
        document.body.classList.add('modal-open');
      } else {
        document.body.classList.remove('modal-open');
      }
    }, [isModalOpen]);

    const formatCurrency = (value) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
    };

    return (
        <>
            <div className="page-header">
                <h2>Quản lý dịch vụ</h2>
            </div>
            <div className="page-container">
                <div className="toolbar">
                    <div className="toolbar-left">
                         <div className="search-wrapper">
                            <span className="material-symbols-outlined icon">search</span>
                            <input
                                type="text"
                                className="search-input"
                                placeholder="Tìm kiếm dịch vụ..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <select className="filter-select" value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}>
                            <option value="all">Tất cả loại</option>
                            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                        </select>
                         <select className="filter-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
                            <option value="name_asc">Sắp xếp theo tên A-Z</option>
                            <option value="name_desc">Sắp xếp theo tên Z-A</option>
                            <option value="price_desc">Giá cao đến thấp</option>
                            <option value="price_asc">Giá thấp đến cao</option>
                        </select>
                    </div>
                    <div className="toolbar-right">
                        <button className="action-button secondary">
                            <span className="material-symbols-outlined">download</span>
                            Xuất CSV
                        </button>
                        <button className="action-button primary" onClick={() => handleOpenModal('add')}>
                             <span className="material-symbols-outlined">add</span>
                            Thêm dịch vụ
                        </button>
                    </div>
                </div>

                <div className="employee-table-wrapper">
                    <table className="employee-table">
                        <thead>
                            <tr>
                                <th>Tên dịch vụ</th>
                                <th>Loại</th>
                                <th>Thời gian</th>
                                <th>Giá tiền</th>
                                <th>Trạng thái</th>
                                <th>Hành động</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedServices.map(service => (
                                <tr key={service.id}>
                                    <td>
                                        <div className="user-cell-info">
                                            <span className="name">{service.name}</span>
                                            <span className="code">{service.code}</span>
                                        </div>
                                    </td>
                                    <td>{service.category}</td>
                                    <td>{service.duration} phút</td>
                                    <td>{formatCurrency(service.price)}</td>
                                    <td>
                                        <span className={`status-badge ${service.status}`}>
                                            {service.status === 'active' ? 'Hoạt động' : 'Không hoạt động'}
                                        </span>
                                    </td>
                                    <td className="table-actions">
                                        <button onClick={() => handleOpenModal('edit', service)} aria-label={`Sửa ${service.name}`}>
                                            <span className="material-symbols-outlined">edit</span>
                                        </button>
                                        <button className="delete" onClick={() => handleOpenModal('delete', service)} aria-label={`Xóa ${service.name}`}>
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
                        Hiển thị {paginatedServices.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0}-
                        {Math.min(currentPage * itemsPerPage, filteredAndSortedServices.length)} trên {filteredAndSortedServices.length}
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
                        modalMode === 'add' ? 'Thêm dịch vụ mới' :
                        modalMode === 'edit' ? 'Chỉnh sửa thông tin dịch vụ' : 'Xác nhận xóa'
                    }
                 >
                    {modalMode === 'add' || modalMode === 'edit' ? (
                        <ServiceForm 
                            service={selectedService} 
                            onSave={handleSaveService} 
                            onCancel={handleCloseModal}
                        />
                    ) : (
                        <div className="confirm-delete">
                            <p>Bạn có chắc chắn muốn xóa dịch vụ <strong>{selectedService?.name}</strong>? Hành động này không thể hoàn tác.</p>
                            <div className="modal-footer">
                                <button className="action-button secondary" onClick={handleCloseModal}>Hủy</button>
                                <button className="action-button primary" style={{backgroundColor: 'var(--red)'}} onClick={handleDeleteService}>Xóa</button>
                            </div>
                        </div>
                    )}
                 </Modal>
            )}
        </>
    );
};
