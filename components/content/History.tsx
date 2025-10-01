import { useState, useMemo, useEffect } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';

const createHistoryData = (t, language) => [
  { id: 1, customer: { name: '伊藤 さくら', code: 'KH001', avatar: 'https://i.pravatar.cc/150?u=c1' }, typeKey: 'payment', details: `${t('history.invoice')} #HD1721053315789`, change: { type: 'money', amount: language === 'jp' ? -7500 : -1200000 }, date: '2024-07-15T14:30:00Z' },
  { id: 2, customer: { name: '加藤 健', code: 'KH002', avatar: 'https://i.pravatar.cc/150?u=c2' }, typeKey: 'topup', details: t('packages.data.gold'), change: { type: 'balance', amount: language === 'jp' ? 23000 : 3680000 }, date: '2024-07-15T11:05:00Z' },
  { id: 3, customer: { name: '伊藤 さくら', code: 'KH001', avatar: 'https://i.pravatar.cc/150?u=c1' }, typeKey: 'points_usage', details: `${t('history.invoice')} #HD1721053315700`, change: { type: 'points', amount: -2500 }, date: '2024-07-14T18:00:00Z' },
  { id: 4, customer: { name: '木村 拓也', code: 'KH004', avatar: 'https://i.pravatar.cc/150?u=c4' }, typeKey: 'payment', details: `${t('history.invoice')} #HD1721053315650`, change: { type: 'money', amount: language === 'jp' ? -4500 : -720000 }, date: '2024-07-14T16:20:00Z' },
  { id: 5, customer: { name: '吉田 あゆみ', code: 'KH005', avatar: 'https://i.pravatar.cc/150?u=c5' }, typeKey: 'topup', details: t('packages.data.platinum'), change: { type: 'balance', amount: language === 'jp' ? 60000 : 9600000 }, date: '2024-07-13T09:00:00Z' },
  { id: 6, customer: { name: '山田 優子', code: 'KH003', avatar: 'https://i.pravatar.cc/150?u=c3' }, typeKey: 'points_earn', details: `${t('history.invoice')} #HD1721053315500`, change: { type: 'points', amount: 450 }, date: '2024-07-12T15:00:00Z' },
  { id: 7, customer: { name: '伊藤 さくら', code: 'KH001', avatar: 'https://i.pravatar.cc/150?u=c1' }, typeKey: 'voucher', details: t('history.voucherGrant'), change: { type: 'voucher', amount: null }, date: '2024-07-11T10:00:00Z' },
  { id: 8, customer: { name: '加藤 健', code: 'KH002', avatar: 'https://i.pravatar.cc/150?u=c2' }, typeKey: 'payment', details: `${t('history.invoice')} #HD1721053315300`, change: { type: 'money', amount: language === 'jp' ? -5000 : -800000 }, date: '2024-07-10T13:45:00Z' },
];

export const History = () => {
    const { t, language, formatCurrency, formatPoints } = useLanguage();
    const [historyData, setHistoryData] = useState(() => createHistoryData(t, language));

    useEffect(() => {
        setHistoryData(createHistoryData(t, language));
    }, [t, language]);
    
    const customersFromHistory = useMemo(() => historyData.reduce((acc, current) => {
        if (!acc.some(customer => customer.code === current.customer.code)) {
            acc.push(current.customer);
        }
        return acc;
    }, []), [historyData]);

    const transactionTypeOptions = [
        { key: 'payment', label: t('history.types.payment') },
        { key: 'topup', label: t('history.types.topup') },
        { key: 'points_usage', label: t('history.types.points_usage') },
        { key: 'points_earn', label: t('history.types.points_earn') },
        { key: 'voucher', label: t('history.types.voucher') },
    ];

    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const [customerSearchTerm, setCustomerSearchTerm] = useState('');
    const [customerCurrentPage, setCustomerCurrentPage] = useState(1);
    const [typeFilter, setTypeFilter] = useState('all');
    const [dateFilter, setDateFilter] = useState({ start: '', end: '' });
    const [historyCurrentPage, setHistoryCurrentPage] = useState(1);

    const itemsPerPage = 10;

    const filteredCustomers = useMemo(() => {
        return customersFromHistory.filter(c =>
            c.name.toLowerCase().includes(customerSearchTerm.toLowerCase()) ||
            c.code.toLowerCase().includes(customerSearchTerm.toLowerCase())
        );
    }, [customersFromHistory, customerSearchTerm]);

    const paginatedCustomers = useMemo(() => {
        const startIndex = (customerCurrentPage - 1) * itemsPerPage;
        return filteredCustomers.slice(startIndex, startIndex + itemsPerPage);
    }, [filteredCustomers, customerCurrentPage, itemsPerPage]);
    const totalCustomerPages = Math.ceil(filteredCustomers.length / itemsPerPage);

    const customerHistory = useMemo(() => {
        if (!selectedCustomer) return [];
        let result = historyData.filter(item => {
            if (item.customer.code !== selectedCustomer.code) return false;
            const matchesType = typeFilter === 'all' || item.typeKey === typeFilter;
            const itemDate = new Date(item.date);
            const startDate = dateFilter.start ? new Date(dateFilter.start) : null;
            const endDate = dateFilter.end ? new Date(dateFilter.end) : null;
            if (startDate) startDate.setHours(0, 0, 0, 0);
            if (endDate) endDate.setHours(23, 59, 59, 999);
            const matchesDate = (!startDate || itemDate >= startDate) && (!endDate || itemDate <= endDate);
            return matchesType && matchesDate;
        });
        result.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        return result;
    }, [selectedCustomer, typeFilter, dateFilter, historyData]);

    const paginatedHistory = useMemo(() => {
        const startIndex = (historyCurrentPage - 1) * itemsPerPage;
        return customerHistory.slice(startIndex, startIndex + itemsPerPage);
    }, [customerHistory, historyCurrentPage, itemsPerPage]);
    const totalHistoryPages = Math.ceil(customerHistory.length / itemsPerPage);

    const handleSelectCustomer = (customer) => {
        setSelectedCustomer(customer);
        setTypeFilter('all');
        setDateFilter({ start: '', end: '' });
        setHistoryCurrentPage(1);
    };

    const handleBackToList = () => setSelectedCustomer(null);
    const handleDateChange = (e) => setDateFilter(prev => ({ ...prev, [e.target.name]: e.target.value }));

    const renderChange = (change) => {
        if (change.amount === null) return '-';
        const isPositive = change.amount > 0;
        const className = `change-cell ${isPositive ? 'positive' : 'negative'}`;
        const prefix = isPositive ? '+' : '';
        let formattedAmount = '';
        switch (change.type) {
            case 'money': case 'balance': formattedAmount = formatCurrency(Math.abs(change.amount)); break;
            case 'points': formattedAmount = formatPoints(Math.abs(change.amount)); break;
        }
        return <span className={className}>{prefix}{formattedAmount}</span>;
    };

    const getTypeBadgeClass = (typeKey) => {
        switch(typeKey) {
            case 'payment': return 'type-payment';
            case 'topup': return 'type-topup';
            case 'points_usage': case 'points_earn': return 'type-points';
            case 'voucher': return 'type-voucher';
            default: return '';
        }
    };
    
    if (selectedCustomer) {
        return (
            <>
                <div className="page-header">
                    <h2>{t('history.detailTitle', { name: selectedCustomer.name })}</h2>
                </div>
                <div className="page-container">
                    <div className="toolbar">
                        <div className="toolbar-left">
                            <button className="action-button secondary" onClick={handleBackToList}>
                                <span className="material-symbols-outlined">arrow_back</span>
                                {t('common.back')}
                            </button>
                            <select className="filter-select" value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
                                <option value="all">{t('history.allTypes')}</option>
                                {transactionTypeOptions.map(type => <option key={type.key} value={type.key}>{type.label}</option>)}
                            </select>
                            <input type="date" name="start" className="filter-select" value={dateFilter.start} onChange={handleDateChange} />
                            <input type="date" name="end" className="filter-select" value={dateFilter.end} onChange={handleDateChange} />
                        </div>
                    </div>
                    <div className="employee-table-wrapper">
                        <table className="employee-table">
                            <thead>
                                <tr>
                                    <th>{t('history.table.type')}</th>
                                    <th>{t('history.table.details')}</th>
                                    <th>{t('history.table.change')}</th>
                                    <th>{t('history.table.date')}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {paginatedHistory.map(item => (
                                    <tr key={item.id}>
                                        <td><span className={`status-badge ${getTypeBadgeClass(item.typeKey)}`}>{t(`history.types.${item.typeKey}`)}</span></td>
                                        <td>{item.details}</td>
                                        <td>{renderChange(item.change)}</td>
                                        <td>{new Date(item.date).toLocaleString(language === 'jp' ? 'ja-JP' : 'vi-VN')}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="pagination-controls">
                        <div className="pagination-summary">
                            {t('pagination.summary', { total: customerHistory.length, start: paginatedHistory.length > 0 ? (historyCurrentPage - 1) * itemsPerPage + 1 : 0, end: Math.min(historyCurrentPage * itemsPerPage, customerHistory.length) })}
                        </div>
                        <div className="pagination-nav">
                            <button onClick={() => setHistoryCurrentPage(1)} disabled={historyCurrentPage === 1}>« {t('pagination.first')}</button>
                            <button onClick={() => setHistoryCurrentPage(p => Math.max(1, p - 1))} disabled={historyCurrentPage === 1}>‹ {t('pagination.prev')}</button>
                            <button onClick={() => setHistoryCurrentPage(p => Math.min(totalHistoryPages, p + 1))} disabled={historyCurrentPage === totalHistoryPages}>{t('pagination.next')} ›</button>
                            <button onClick={() => setHistoryCurrentPage(totalHistoryPages)} disabled={historyCurrentPage === totalHistoryPages}>{t('pagination.last')} »</button>
                        </div>
                    </div>
                </div>
            </>
        );
    }

    return (
        <>
            <div className="page-header">
                <h2>{t('history.title')}</h2>
                <p style={{color: 'var(--text-secondary)', marginTop: '0.5rem', fontWeight: 400}}>{t('history.selectPrompt')}</p>
            </div>
            <div className="page-container">
                <div className="toolbar">
                    <div className="toolbar-left">
                        <div className="search-wrapper">
                            <span className="material-symbols-outlined icon">search</span>
                            <input
                                type="text"
                                className="search-input"
                                placeholder={t('history.searchPlaceholder')}
                                value={customerSearchTerm}
                                onChange={(e) => setCustomerSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>
                </div>
                <div className="employee-table-wrapper">
                    <table className="employee-table">
                        <thead>
                            <tr>
                                <th>{t('history.customerList.customer')}</th>
                                <th>{t('history.customerList.customerId')}</th>
                                <th>{t('history.customerList.actions')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedCustomers.map(customer => (
                                <tr key={customer.code}>
                                    <td>
                                        <div className="user-cell">
                                            <img src={customer.avatar} alt={customer.name} className="user-avatar" />
                                            <span className="name">{customer.name}</span>
                                        </div>
                                    </td>
                                    <td>{customer.code}</td>
                                    <td>
                                        <button className="action-button secondary" onClick={() => handleSelectCustomer(customer)}>
                                            <span className="material-symbols-outlined">history</span>
                                            {t('history.viewHistoryButton')}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="pagination-controls">
                    <div className="pagination-summary">
                        {t('pagination.summary', { total: filteredCustomers.length, start: paginatedCustomers.length > 0 ? (customerCurrentPage - 1) * itemsPerPage + 1 : 0, end: Math.min(customerCurrentPage * itemsPerPage, filteredCustomers.length) })}
                    </div>
                    <div className="pagination-nav">
                        <button onClick={() => setCustomerCurrentPage(1)} disabled={customerCurrentPage === 1}>« {t('pagination.first')}</button>
                        <button onClick={() => setCustomerCurrentPage(p => Math.max(1, p - 1))} disabled={customerCurrentPage === 1}>‹ {t('pagination.prev')}</button>
                        <button onClick={() => setCustomerCurrentPage(p => Math.min(totalCustomerPages, p + 1))} disabled={customerCurrentPage === totalCustomerPages}>{t('pagination.next')} ›</button>
                        <button onClick={() => setCustomerCurrentPage(totalCustomerPages)} disabled={customerCurrentPage === totalCustomerPages}>{t('pagination.last')} »</button>
                    </div>
                </div>
            </div>
        </>
    );
};