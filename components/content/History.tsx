import { useState, useMemo } from 'react';

const historyData = [
  { id: 1, customer: { name: 'Nguyễn Thị Lan', code: 'KH001', avatar: 'https://i.pravatar.cc/150?u=c1' }, type: 'Thanh toán', details: 'Hóa đơn #HD1721053315789', change: { type: 'money', amount: -750000 }, date: '2024-07-15T14:30:00Z' },
  { id: 2, customer: { name: 'Trần Văn Bình', code: 'KH002', avatar: 'https://i.pravatar.cc/150?u=c2' }, type: 'Nạp tiền', details: 'Nạp Gói Vàng', change: { type: 'balance', amount: 2300000 }, date: '2024-07-15T11:05:00Z' },
  { id: 3, customer: { name: 'Nguyễn Thị Lan', code: 'KH001', avatar: 'https://i.pravatar.cc/150?u=c1' }, type: 'Sử dụng điểm', details: 'Thanh toán Hóa đơn #HD1721053315700', change: { type: 'points', amount: -2500 }, date: '2024-07-14T18:00:00Z' },
  { id: 4, customer: { name: 'Phạm Văn Dũng', code: 'KH004', avatar: 'https://i.pravatar.cc/150?u=c4' }, type: 'Thanh toán', details: 'Hóa đơn #HD1721053315650', change: { type: 'money', amount: -450000 }, date: '2024-07-14T16:20:00Z' },
  { id: 5, customer: { name: 'Hoàng Thị Thu', code: 'KH005', avatar: 'https://i.pravatar.cc/150?u=c5' }, type: 'Nạp tiền', details: 'Nạp Gói Bạch Kim', change: { type: 'balance', amount: 6000000 }, date: '2024-07-13T09:00:00Z' },
  { id: 6, customer: { name: 'Lê Thị Mai', code: 'KH003', avatar: 'https://i.pravatar.cc/150?u=c3' }, type: 'Tích điểm', details: 'Hóa đơn #HD1721053315500', change: { type: 'points', amount: 450 }, date: '2024-07-12T15:00:00Z' },
  { id: 7, customer: { name: 'Nguyễn Thị Lan', code: 'KH001', avatar: 'https://i.pravatar.cc/150?u=c1' }, type: 'Tặng vé', details: 'Tặng vé Giảm giá 15%', change: { type: 'voucher', amount: null }, date: '2024-07-11T10:00:00Z' },
  { id: 8, customer: { name: 'Trần Văn Bình', code: 'KH002', avatar: 'https://i.pravatar.cc/150?u=c2' }, type: 'Thanh toán', details: 'Hóa đơn #HD1721053315300', change: { type: 'money', amount: -500000 }, date: '2024-07-10T13:45:00Z' },
];

const transactionTypes = ['Thanh toán', 'Nạp tiền', 'Sử dụng điểm', 'Tích điểm', 'Tặng vé'];

// Derive a unique list of customers from the history data
const customersFromHistory = historyData.reduce((acc, current) => {
    if (!acc.some(customer => customer.code === current.customer.code)) {
        acc.push(current.customer);
    }
    return acc;
}, []);


export const History = () => {
    const [selectedCustomer, setSelectedCustomer] = useState(null);

    // States for Customer List View
    const [customerSearchTerm, setCustomerSearchTerm] = useState('');
    const [customerCurrentPage, setCustomerCurrentPage] = useState(1);
    const [itemsPerPage] = useState(10);

    // States for Detail View
    const [typeFilter, setTypeFilter] = useState('all');
    const [dateFilter, setDateFilter] = useState({ start: '', end: '' });
    const [historyCurrentPage, setHistoryCurrentPage] = useState(1);

    // Memoized list for customers
    const filteredCustomers = useMemo(() => {
        return customersFromHistory.filter(c =>
            c.name.toLowerCase().includes(customerSearchTerm.toLowerCase()) ||
            c.code.toLowerCase().includes(customerSearchTerm.toLowerCase())
        );
    }, [customerSearchTerm]);

    const paginatedCustomers = useMemo(() => {
        const startIndex = (customerCurrentPage - 1) * itemsPerPage;
        return filteredCustomers.slice(startIndex, startIndex + itemsPerPage);
    }, [filteredCustomers, customerCurrentPage, itemsPerPage]);

    const totalCustomerPages = Math.ceil(filteredCustomers.length / itemsPerPage);

    // Memoized list for a customer's history
    const customerHistory = useMemo(() => {
        if (!selectedCustomer) return [];

        let result = historyData.filter(item => {
            if (item.customer.code !== selectedCustomer.code) return false;

            const matchesType = typeFilter === 'all' || item.type === typeFilter;
            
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
    }, [selectedCustomer, typeFilter, dateFilter]);

    const paginatedHistory = useMemo(() => {
        const startIndex = (historyCurrentPage - 1) * itemsPerPage;
        return customerHistory.slice(startIndex, startIndex + itemsPerPage);
    }, [customerHistory, historyCurrentPage, itemsPerPage]);

    const totalHistoryPages = Math.ceil(customerHistory.length / itemsPerPage);

    // Event Handlers
    const handleSelectCustomer = (customer) => {
        setSelectedCustomer(customer);
        setTypeFilter('all');
        setDateFilter({ start: '', end: '' });
        setHistoryCurrentPage(1);
    };

    const handleBackToList = () => {
        setSelectedCustomer(null);
    };
    
    const handleDateChange = (e) => {
        const {name, value} = e.target;
        setDateFilter(prev => ({...prev, [name]: value}));
    };

    // Render Helpers
    const renderChange = (change) => {
        if (change.amount === null) return '-';
        const isPositive = change.amount > 0;
        const className = `change-cell ${isPositive ? 'positive' : 'negative'}`;
        const prefix = isPositive ? '+' : '';
        const formattedAmount = Math.abs(change.amount).toLocaleString('vi-VN');
        let unit = '';
        switch (change.type) {
            case 'money': case 'balance': unit = 'đ'; break;
            case 'points': unit = ' điểm'; break;
        }
        return <span className={className}>{prefix}{formattedAmount}{unit}</span>;
    };

    const getTypeBadgeClass = (type) => {
        switch(type) {
            case 'Thanh toán': return 'type-payment';
            case 'Nạp tiền': return 'type-topup';
            case 'Sử dụng điểm': case 'Tích điểm': return 'type-points';
            case 'Tặng vé': return 'type-voucher';
            default: return '';
        }
    };
    
    if (selectedCustomer) {
        // == RENDER DETAIL VIEW ==
        return (
            <>
                <div className="page-header">
                    <h2>Lịch sử giao dịch: {selectedCustomer.name}</h2>
                </div>
                <div className="page-container">
                    <div className="toolbar">
                        <div className="toolbar-left">
                            <button className="action-button secondary" onClick={handleBackToList}>
                                <span className="material-symbols-outlined">arrow_back</span>
                                Quay lại
                            </button>
                            <select className="filter-select" value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
                                <option value="all">Tất cả loại G/D</option>
                                {transactionTypes.map(type => <option key={type} value={type}>{type}</option>)}
                            </select>
                            <input type="date" name="start" className="filter-select" value={dateFilter.start} onChange={handleDateChange} />
                            <input type="date" name="end" className="filter-select" value={dateFilter.end} onChange={handleDateChange} />
                        </div>
                    </div>

                    <div className="employee-table-wrapper">
                        <table className="employee-table">
                            <thead>
                                <tr>
                                    <th>Loại giao dịch</th>
                                    <th>Chi tiết</th>
                                    <th>Thay đổi</th>
                                    <th>Ngày thực hiện</th>
                                </tr>
                            </thead>
                            <tbody>
                                {paginatedHistory.map(item => (
                                    <tr key={item.id}>
                                        <td><span className={`status-badge ${getTypeBadgeClass(item.type)}`}>{item.type}</span></td>
                                        <td>{item.details}</td>
                                        <td>{renderChange(item.change)}</td>
                                        <td>{new Date(item.date).toLocaleString('vi-VN')}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="pagination-controls">
                        <div className="pagination-summary">
                            Hiển thị {paginatedHistory.length > 0 ? (historyCurrentPage - 1) * itemsPerPage + 1 : 0}-
                            {Math.min(historyCurrentPage * itemsPerPage, customerHistory.length)} trên {customerHistory.length}
                        </div>
                        <div className="pagination-nav">
                            <button onClick={() => setHistoryCurrentPage(1)} disabled={historyCurrentPage === 1}>« Đầu</button>
                            <button onClick={() => setHistoryCurrentPage(p => Math.max(1, p - 1))} disabled={historyCurrentPage === 1}>‹ Trước</button>
                            <button onClick={() => setHistoryCurrentPage(p => Math.min(totalHistoryPages, p + 1))} disabled={historyCurrentPage === totalHistoryPages}>Sau ›</button>
                            <button onClick={() => setHistoryCurrentPage(totalHistoryPages)} disabled={historyCurrentPage === totalHistoryPages}>Cuối »</button>
                        </div>
                    </div>
                </div>
            </>
        );
    }

    // == RENDER CUSTOMER LIST VIEW ==
    return (
        <>
            <div className="page-header">
                <h2>Lịch sử khách hàng</h2>
                <p style={{color: 'var(--text-secondary)', marginTop: '0.5rem', fontWeight: 400}}>Chọn một khách hàng để xem lịch sử giao dịch chi tiết.</p>
            </div>
            <div className="page-container">
                <div className="toolbar">
                    <div className="toolbar-left">
                        <div className="search-wrapper">
                            <span className="material-symbols-outlined icon">search</span>
                            <input
                                type="text"
                                className="search-input"
                                placeholder="Tìm khách hàng theo tên hoặc mã..."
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
                                <th>Khách hàng</th>
                                <th>Mã khách hàng</th>
                                <th>Hành động</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedCustomers.map(customer => (
                                <tr key={customer.code}>
                                    <td>
                                        <div className="user-cell">
                                            <img src={customer.avatar} alt={customer.name} className="user-avatar" />
                                            <div className="user-cell-info">
                                                <span className="name">{customer.name}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td>{customer.code}</td>
                                    <td>
                                        <button className="action-button secondary" onClick={() => handleSelectCustomer(customer)}>
                                            <span className="material-symbols-outlined">history</span>
                                            Xem lịch sử
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="pagination-controls">
                    <div className="pagination-summary">
                        Hiển thị {paginatedCustomers.length > 0 ? (customerCurrentPage - 1) * itemsPerPage + 1 : 0}-
                        {Math.min(customerCurrentPage * itemsPerPage, filteredCustomers.length)} trên {filteredCustomers.length}
                    </div>
                    <div className="pagination-nav">
                        <button onClick={() => setCustomerCurrentPage(1)} disabled={customerCurrentPage === 1}>« Đầu</button>
                        <button onClick={() => setCustomerCurrentPage(p => Math.max(1, p - 1))} disabled={customerCurrentPage === 1}>‹ Trước</button>
                        <button onClick={() => setCustomerCurrentPage(p => Math.min(totalCustomerPages, p + 1))} disabled={customerCurrentPage === totalCustomerPages}>Sau ›</button>
                        <button onClick={() => setCustomerCurrentPage(totalCustomerPages)} disabled={customerCurrentPage === totalCustomerPages}>Cuối »</button>
                    </div>
                </div>
            </div>
        </>
    );
};
