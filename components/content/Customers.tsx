import { useState, useMemo, useEffect } from 'react';
import { Modal } from '../Modal';
import { CustomerForm } from '../CustomerForm';
import { useLanguage } from '../../contexts/LanguageContext';

const createCustomersData = () => [
  { id: 1, name: '伊藤 さくら', avatar: 'https://i.pravatar.cc/150?u=c1', code: 'KH001', email: 'sakura.ito@example.com', phone: '090-1111-2222', statusKey: 'vip', joinDate: '2023-01-15', points: 2580 },
  { id: 2, name: '加藤 健', avatar: 'https://i.pravatar.cc/150?u=c2', code: 'KH002', email: 'ken.kato@example.com', phone: '080-2222-3333', statusKey: 'regular', joinDate: '2022-11-02', points: 850 },
  { id: 3, name: '山田 優子', avatar: 'https://i.pravatar.cc/150?u=c3', code: 'KH003', email: 'yuko.yamada@example.com', phone: '070-3333-4444', statusKey: 'regular', joinDate: '2023-09-10', points: 420 },
  { id: 4, name: '木村 拓也', avatar: 'https://i.pravatar.cc/150?u=c4', code: 'KH004', email: 'takuya.kimura@example.com', phone: '090-4444-5555', statusKey: 'new', joinDate: '2024-03-01', points: 50 },
  { id: 5, name: '吉田 あゆみ', avatar: 'https://i.pravatar.cc/150?u=c5', code: 'KH005', email: 'ayumi.yoshida@example.com', phone: '080-5555-6666', statusKey: 'vip', joinDate: '2021-07-18', points: 3120 },
];

export const Customers = () => {
    const { t, formatPoints } = useLanguage();
    const [customers, setCustomers] = useState(createCustomersData);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [sortBy, setSortBy] = useState('name_asc');
    const [currentPage, setCurrentPage] = useState(1);
    
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState('add');
    const [selectedCustomer, setSelectedCustomer] = useState(null);

    const statusOptions = [
        { key: 'vip', label: t('status.vip') },
        { key: 'regular', label: t('status.regular') },
        { key: 'new', label: t('status.new') }
    ];

    const filteredAndSortedCustomers = useMemo(() => {
        let result = customers
            .filter(cust => cust.name.toLowerCase().includes(searchTerm.toLowerCase()))
            .filter(cust => statusFilter === 'all' || cust.statusKey === statusFilter);

        const [key, order] = sortBy.split('_');
        result.sort((a, b) => {
            const valA = a[key]?.toLowerCase() || '';
            const valB = b[key]?.toLowerCase() || '';
            if (valA < valB) return order === 'asc' ? -1 : 1;
            if (valA > valB) return order === 'asc' ? 1 : -1;
            return 0;
        });
        return result;
    }, [customers, searchTerm, statusFilter, sortBy]);

    const itemsPerPage = 10;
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
                id: Date.now(),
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

    const getStatusBadgeClass = (statusKey) => {
        switch(statusKey) {
            case 'vip': return 'status-badge-vip';
            case 'regular': return 'status-badge-regular';
            case 'new': return 'status-badge-new';
            default: return '';
        }
    }

    return (
        <>
            <div className="page-header">
                <h2>{t('customers.title')}</h2>
            </div>
            <div className="page-container">
                <div className="toolbar">
                    <div className="toolbar-left">
                         <div className="search-wrapper">
                            <span className="material-symbols-outlined icon">search</span>
                            <input
                                type="text"
                                className="search-input"
                                placeholder={t('customers.searchPlaceholder')}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <select className="filter-select" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
                            <option value="all">{t('customers.allStatuses')}</option>
                            {statusOptions.map(status => <option key={status.key} value={status.key}>{status.label}</option>)}
                        </select>
                         <select className="filter-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
                            <option value="name_asc">{t('customers.sortNameAsc')}</option>
                            <option value="name_desc">{t('customers.sortNameDesc')}</option>
                            <option value="joinDate_desc">{t('customers.sortNewest')}</option>
                            <option value="joinDate_asc">{t('customers.sortOldest')}</option>
                        </select>
                    </div>
                    <div className="toolbar-right">
                        <button className="action-button secondary">
                            <span className="material-symbols-outlined">download</span>
                            {t('common.exportCsv')}
                        </button>
                        <button className="action-button primary" onClick={() => handleOpenModal('add')}>
                             <span className="material-symbols-outlined">add</span>
                            {t('customers.addCustomer')}
                        </button>
                    </div>
                </div>

                <div className="employee-table-wrapper">
                    <table className="employee-table">
                        <thead>
                            <tr>
                                <th>{t('customers.table.customerName')}</th>
                                <th>{t('customers.table.contact')}</th>
                                <th>{t('customers.table.points')}</th>
                                <th>{t('customers.table.status')}</th>
                                <th>{t('customers.table.actions')}</th>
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
                                    <td>{formatPoints(cust.points, false)}</td>
                                    <td>
                                        <span className={`status-badge ${getStatusBadgeClass(cust.statusKey)}`}>
                                            {t(`status.${cust.statusKey}`)}
                                        </span>
                                    </td>
                                    <td className="table-actions">
                                        <button onClick={() => handleOpenModal('edit', cust)} aria-label={t('aria.edit', { name: cust.name })}>
                                            <span className="material-symbols-outlined">edit</span>
                                        </button>
                                        <button className="delete" onClick={() => handleOpenModal('delete', cust)} aria-label={t('aria.delete', { name: cust.name })}>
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
                            total: filteredAndSortedCustomers.length,
                            start: paginatedCustomers.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0,
                            end: Math.min(currentPage * itemsPerPage, filteredAndSortedCustomers.length)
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
                        modalMode === 'add' ? t('customers.modal.addTitle') :
                        modalMode === 'edit' ? t('customers.modal.editTitle') : t('customers.modal.deleteTitle')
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
                            <p>{t('customers.modal.deleteConfirm', { name: selectedCustomer?.name })}</p>
                            <div className="modal-footer">
                                <button className="action-button secondary" onClick={handleCloseModal}>{t('common.cancel')}</button>
                                <button className="action-button primary" style={{backgroundColor: 'var(--red)'}} onClick={handleDeleteCustomer}>{t('common.delete')}</button>
                            </div>
                        </div>
                    )}
                 </Modal>
            )}
        </>
    );
};