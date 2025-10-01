import { useState, useMemo, useEffect } from 'react';
import { Modal } from '../Modal';
import { PackageForm } from '../PackageForm';

const packagesData = [
  { id: 1, name: 'Gói Bạc', code: 'GOI001', price: 1000000, value: 1100000, description: 'Tặng thêm 100.000đ', status: 'active' },
  { id: 2, name: 'Gói Vàng', code: 'GOI002', price: 2000000, value: 2300000, description: 'Tặng thêm 300.000đ', status: 'active' },
  { id: 3, name: 'Gói Bạch Kim', code: 'GOI003', price: 5000000, value: 6000000, description: 'Tặng thêm 1.000.000đ', status: 'active' },
  { id: 4, name: 'Gói Kim Cương', code: 'GOI004', price: 10000000, value: 12500000, description: 'Tặng thêm 2.500.000đ', status: 'active' },
  { id: 5, name: 'Gói dùng thử', code: 'GOI005', price: 500000, value: 500000, description: 'Không áp dụng khuyến mãi', status: 'inactive' },
];


export const Packages = () => {
    const [packages, setPackages] = useState(packagesData);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState('price_asc');
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState('add'); // 'add', 'edit', 'delete'
    const [selectedPackage, setSelectedPackage] = useState(null);

    const filteredAndSortedPackages = useMemo(() => {
        let result = packages
            .filter(pkg => pkg.name.toLowerCase().includes(searchTerm.toLowerCase()));

        const [key, order] = sortBy.split('_');
        result.sort((a, b) => {
            if (a[key] < b[key]) return order === 'asc' ? -1 : 1;
            if (a[key] > b[key]) return order === 'asc' ? 1 : -1;
            return 0;
        });
        return result;
    }, [packages, searchTerm, sortBy]);

    const paginatedPackages = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        return filteredAndSortedPackages.slice(startIndex, startIndex + itemsPerPage);
    }, [filteredAndSortedPackages, currentPage, itemsPerPage]);

    const totalPages = Math.ceil(filteredAndSortedPackages.length / itemsPerPage);

    const handleOpenModal = (mode, pkg = null) => {
        setModalMode(mode);
        setSelectedPackage(pkg);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedPackage(null);
    };

    const handleSavePackage = (packageData) => {
        if (modalMode === 'add') {
            const newPackage = { 
                ...packageData, 
                id: Date.now(),
                code: `GOI${String(packages.length + 1).padStart(3, '0')}`,
            };
            setPackages([...packages, newPackage]);
        } else {
            setPackages(packages.map(p => p.id === packageData.id ? { ...p, ...packageData } : p));
        }
        handleCloseModal();
    };

    const handleDeletePackage = () => {
        setPackages(packages.filter(p => p.id !== selectedPackage.id));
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
                <h2>Quản lý nạp tiền theo gói</h2>
            </div>
            <div className="page-container">
                <div className="toolbar">
                    <div className="toolbar-left">
                         <div className="search-wrapper">
                            <span className="material-symbols-outlined icon">search</span>
                            <input
                                type="text"
                                className="search-input"
                                placeholder="Tìm kiếm gói..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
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
                            Thêm gói
                        </button>
                    </div>
                </div>

                <div className="employee-table-wrapper">
                    <table className="employee-table">
                        <thead>
                            <tr>
                                <th>Tên gói</th>
                                <th>Giá tiền</th>
                                <th>Giá trị thực nhận</th>
                                <th>Mô tả</th>
                                <th>Trạng thái</th>
                                <th>Hành động</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedPackages.map(pkg => (
                                <tr key={pkg.id}>
                                    <td>
                                        <div className="user-cell-info">
                                            <span className="name">{pkg.name}</span>
                                            <span className="code">{pkg.code}</span>
                                        </div>
                                    </td>
                                    <td>{formatCurrency(pkg.price)}</td>
                                    <td>{formatCurrency(pkg.value)}</td>
                                    <td>{pkg.description}</td>
                                    <td>
                                        <span className={`status-badge ${pkg.status}`}>
                                            {pkg.status === 'active' ? 'Hoạt động' : 'Không hoạt động'}
                                        </span>
                                    </td>
                                    <td className="table-actions">
                                        <button onClick={() => handleOpenModal('edit', pkg)} aria-label={`Sửa ${pkg.name}`}>
                                            <span className="material-symbols-outlined">edit</span>
                                        </button>
                                        <button className="delete" onClick={() => handleOpenModal('delete', pkg)} aria-label={`Xóa ${pkg.name}`}>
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
                        Hiển thị {paginatedPackages.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0}-
                        {Math.min(currentPage * itemsPerPage, filteredAndSortedPackages.length)} trên {filteredAndSortedPackages.length}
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
                        modalMode === 'add' ? 'Thêm gói nạp tiền' :
                        modalMode === 'edit' ? 'Chỉnh sửa gói nạp tiền' : 'Xác nhận xóa'
                    }
                 >
                    {modalMode === 'add' || modalMode === 'edit' ? (
                        <PackageForm 
                            pkg={selectedPackage} 
                            onSave={handleSavePackage} 
                            onCancel={handleCloseModal}
                        />
                    ) : (
                        <div className="confirm-delete">
                            <p>Bạn có chắc chắn muốn xóa gói <strong>{selectedPackage?.name}</strong>? Hành động này không thể hoàn tác.</p>
                            <div className="modal-footer">
                                <button className="action-button secondary" onClick={handleCloseModal}>Hủy</button>
                                <button className="action-button primary" style={{backgroundColor: 'var(--red)'}} onClick={handleDeletePackage}>Xóa</button>
                            </div>
                        </div>
                    )}
                 </Modal>
            )}
        </>
    );
};
