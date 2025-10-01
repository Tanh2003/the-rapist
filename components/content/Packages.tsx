import { useState, useMemo, useEffect } from 'react';
import { Modal } from '../Modal';
import { PackageForm } from '../PackageForm';
import { useLanguage } from '../../contexts/LanguageContext';

const createPackagesData = (t, language) => [
  { id: 1, name: t('packages.data.silver'), code: 'GOI001', price: language === 'jp' ? 10000 : 1600000, value: language === 'jp' ? 11000 : 1760000, description: t('packages.data.bonus', { amount: language === 'jp' ? '1,000円' : '160,000₫' }), status: 'active' },
  { id: 2, name: t('packages.data.gold'), code: 'GOI002', price: language === 'jp' ? 20000 : 3200000, value: language === 'jp' ? 23000 : 3680000, description: t('packages.data.bonus', { amount: language === 'jp' ? '3,000円' : '480,000₫' }), status: 'active' },
  { id: 3, name: t('packages.data.platinum'), code: 'GOI003', price: language === 'jp' ? 50000 : 8000000, value: language === 'jp' ? 60000 : 9600000, description: t('packages.data.bonus', { amount: language === 'jp' ? '10,000円' : '1,600,000₫' }), status: 'active' },
  { id: 4, name: t('packages.data.diamond'), code: 'GOI004', price: language === 'jp' ? 100000 : 16000000, value: language === 'jp' ? 125000 : 20000000, description: t('packages.data.bonus', { amount: language === 'jp' ? '25,000円' : '4,000,000₫' }), status: 'active' },
  { id: 5, name: t('packages.data.trial'), code: 'GOI005', price: language === 'jp' ? 5000 : 800000, value: language === 'jp' ? 5000 : 800000, description: t('packages.data.noBonus'), status: 'inactive' },
];

export const Packages = () => {
    const { t, language, formatCurrency } = useLanguage();
    const [packages, setPackages] = useState(() => createPackagesData(t, language));
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState('price_asc');
    const [currentPage, setCurrentPage] = useState(1);
    
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState('add');
    const [selectedPackage, setSelectedPackage] = useState(null);

    useEffect(() => {
        setPackages(createPackagesData(t, language));
    }, [t, language]);

    const filteredAndSortedPackages = useMemo(() => {
        let result = packages
            .filter(pkg => pkg.name.toLowerCase().includes(searchTerm.toLowerCase()));

        const [key, order] = sortBy.split('_');
        result.sort((a, b) => {
            const valA = typeof a[key] === 'string' ? a[key].toLowerCase() : a[key];
            const valB = typeof b[key] === 'string' ? b[key].toLowerCase() : b[key];
            if (valA < valB) return order === 'asc' ? -1 : 1;
            if (valA > valB) return order === 'asc' ? 1 : -1;
            return 0;
        });
        return result;
    }, [packages, searchTerm, sortBy]);

    const itemsPerPage = 10;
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


    return (
        <>
            <div className="page-header">
                <h2>{t('packages.title')}</h2>
            </div>
            <div className="page-container">
                <div className="toolbar">
                    <div className="toolbar-left">
                         <div className="search-wrapper">
                            <span className="material-symbols-outlined icon">search</span>
                            <input
                                type="text"
                                className="search-input"
                                placeholder={t('packages.searchPlaceholder')}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                         <select className="filter-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
                            <option value="name_asc">{t('packages.sortNameAsc')}</option>
                            <option value="name_desc">{t('packages.sortNameDesc')}</option>
                            <option value="price_desc">{t('packages.sortPriceDesc')}</option>
                            <option value="price_asc">{t('packages.sortPriceAsc')}</option>
                        </select>
                    </div>
                    <div className="toolbar-right">
                        <button className="action-button secondary">
                            <span className="material-symbols-outlined">download</span>
                            {t('common.exportCsv')}
                        </button>
                        <button className="action-button primary" onClick={() => handleOpenModal('add')}>
                             <span className="material-symbols-outlined">add</span>
                            {t('packages.addPackage')}
                        </button>
                    </div>
                </div>

                <div className="employee-table-wrapper">
                    <table className="employee-table">
                        <thead>
                            <tr>
                                <th>{t('packages.table.packageName')}</th>
                                <th>{t('packages.table.price')}</th>
                                <th>{t('packages.table.value')}</th>
                                <th>{t('packages.table.description')}</th>
                                <th>{t('packages.table.status')}</th>
                                <th>{t('packages.table.actions')}</th>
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
                                            {t(`status.${pkg.status}`)}
                                        </span>
                                    </td>
                                    <td className="table-actions">
                                        <button onClick={() => handleOpenModal('edit', pkg)} aria-label={t('aria.edit', { name: pkg.name })}>
                                            <span className="material-symbols-outlined">edit</span>
                                        </button>
                                        <button className="delete" onClick={() => handleOpenModal('delete', pkg)} aria-label={t('aria.delete', { name: pkg.name })}>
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
                            total: filteredAndSortedPackages.length,
                            start: paginatedPackages.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0,
                            end: Math.min(currentPage * itemsPerPage, filteredAndSortedPackages.length)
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
                        modalMode === 'add' ? t('packages.modal.addTitle') :
                        modalMode === 'edit' ? t('packages.modal.editTitle') : t('packages.modal.deleteTitle')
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
                            <p>{t('packages.modal.deleteConfirm', { name: selectedPackage?.name })}</p>
                            <div className="modal-footer">
                                <button className="action-button secondary" onClick={handleCloseModal}>{t('common.cancel')}</button>
                                <button className="action-button primary" style={{backgroundColor: 'var(--red)'}} onClick={handleDeletePackage}>{t('common.delete')}</button>
                            </div>
                        </div>
                    )}
                 </Modal>
            )}
        </>
    );
};