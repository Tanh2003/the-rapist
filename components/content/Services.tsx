import { useState, useMemo, useEffect } from 'react';
import { Modal } from '../Modal';
import { ServiceForm } from '../ServiceForm';
import { useLanguage } from '../../contexts/LanguageContext';

const createServicesData = (t, language) => [
  { id: 1, name: t('services.data.thai'), code: 'DV001', categoryKey: 'body', duration: 60, price: language === 'jp' ? 5000 : 800000, status: 'active' },
  { id: 2, name: t('services.data.hotStone'), code: 'DV002', categoryKey: 'body', duration: 90, price: language === 'jp' ? 7500 : 1200000, status: 'active' },
  { id: 3, name: t('services.data.neckShoulder'), code: 'DV003', categoryKey: 'therapy', duration: 45, price: language === 'jp' ? 4500 : 720000, status: 'active' },
  { id: 4, name: t('services.data.herbalFoot'), code: 'DV004', categoryKey: 'body', duration: 60, price: language === 'jp' ? 4000 : 640000, status: 'inactive' },
  { id: 5, name: t('services.data.facial'), code: 'DV005', categoryKey: 'facial', duration: 75, price: language === 'jp' ? 8000 : 1280000, status: 'active' },
  { id: 6, name: t('services.data.package'), code: 'DV006', categoryKey: 'package', duration: 120, price: language === 'jp' ? 12000 : 1920000, status: 'active' },
];

export const Services = () => {
    const { t, language, formatCurrency } = useLanguage();
    const [services, setServices] = useState(() => createServicesData(t, language));
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('all');
    const [sortBy, setSortBy] = useState('name_asc');
    const [currentPage, setCurrentPage] = useState(1);
    
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState('add');
    const [selectedService, setSelectedService] = useState(null);

    const categoryOptions = [
        { key: 'body', label: t('services.categories.body') },
        { key: 'therapy', label: t('services.categories.therapy') },
        { key: 'facial', label: t('services.categories.facial') },
        { key: 'package', label: t('services.categories.package') }
    ];

    useEffect(() => {
        setServices(createServicesData(t, language));
    }, [t, language]);


    const filteredAndSortedServices = useMemo(() => {
        let result = services
            .filter(service => service.name.toLowerCase().includes(searchTerm.toLowerCase()))
            .filter(service => categoryFilter === 'all' || service.categoryKey === categoryFilter);

        const [key, order] = sortBy.split('_');
        result.sort((a, b) => {
            const valA = typeof a[key] === 'string' ? a[key].toLowerCase() : a[key];
            const valB = typeof b[key] === 'string' ? b[key].toLowerCase() : b[key];
            if (valA < valB) return order === 'asc' ? -1 : 1;
            if (valA > valB) return order === 'asc' ? 1 : -1;
            return 0;
        });
        return result;
    }, [services, searchTerm, categoryFilter, sortBy]);

    const itemsPerPage = 10;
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

    return (
        <>
            <div className="page-header">
                <h2>{t('services.title')}</h2>
            </div>
            <div className="page-container">
                <div className="toolbar">
                    <div className="toolbar-left">
                         <div className="search-wrapper">
                            <span className="material-symbols-outlined icon">search</span>
                            <input
                                type="text"
                                className="search-input"
                                placeholder={t('services.searchPlaceholder')}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <select className="filter-select" value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}>
                            <option value="all">{t('services.allCategories')}</option>
                            {categoryOptions.map(cat => <option key={cat.key} value={cat.key}>{cat.label}</option>)}
                        </select>
                         <select className="filter-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
                            <option value="name_asc">{t('services.sortNameAsc')}</option>
                            <option value="name_desc">{t('services.sortNameDesc')}</option>
                            <option value="price_desc">{t('services.sortPriceDesc')}</option>
                            <option value="price_asc">{t('services.sortPriceAsc')}</option>
                        </select>
                    </div>
                    <div className="toolbar-right">
                        <button className="action-button secondary">
                            <span className="material-symbols-outlined">download</span>
                            {t('common.exportCsv')}
                        </button>
                        <button className="action-button primary" onClick={() => handleOpenModal('add')}>
                             <span className="material-symbols-outlined">add</span>
                            {t('services.addService')}
                        </button>
                    </div>
                </div>

                <div className="employee-table-wrapper">
                    <table className="employee-table">
                        <thead>
                            <tr>
                                <th>{t('services.table.serviceName')}</th>
                                <th>{t('services.table.category')}</th>
                                <th>{t('services.table.duration')}</th>
                                <th>{t('services.table.price')}</th>
                                <th>{t('services.table.status')}</th>
                                <th>{t('services.table.actions')}</th>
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
                                    <td>{t(`services.categories.${service.categoryKey}`)}</td>
                                    <td>{t('services.durationUnit', { duration: service.duration })}</td>
                                    <td>{formatCurrency(service.price)}</td>
                                    <td>
                                        <span className={`status-badge ${service.status}`}>
                                            {t(`status.${service.status}`)}
                                        </span>
                                    </td>
                                    <td className="table-actions">
                                        <button onClick={() => handleOpenModal('edit', service)} aria-label={t('aria.edit', { name: service.name })}>
                                            <span className="material-symbols-outlined">edit</span>
                                        </button>
                                        <button className="delete" onClick={() => handleOpenModal('delete', service)} aria-label={t('aria.delete', { name: service.name })}>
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
                            total: filteredAndSortedServices.length,
                            start: paginatedServices.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0,
                            end: Math.min(currentPage * itemsPerPage, filteredAndSortedServices.length)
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
                        modalMode === 'add' ? t('services.modal.addTitle') :
                        modalMode === 'edit' ? t('services.modal.editTitle') : t('services.modal.deleteTitle')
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
                            <p>{t('services.modal.deleteConfirm', { name: selectedService?.name })}</p>
                            <div className="modal-footer">
                                <button className="action-button secondary" onClick={handleCloseModal}>{t('common.cancel')}</button>
                                <button className="action-button primary" style={{backgroundColor: 'var(--red)'}} onClick={handleDeleteService}>{t('common.delete')}</button>
                            </div>
                        </div>
                    )}
                 </Modal>
            )}
        </>
    );
};