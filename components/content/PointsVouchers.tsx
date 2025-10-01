import { useState, useMemo, useEffect } from 'react';
import { Modal } from '../Modal';
import { Logo } from '../Logo';

const pointsVouchersData = [
  { id: 1, name: 'Nguyễn Thị Lan', avatar: 'https://i.pravatar.cc/150?u=c1', code: 'KH001', currentPoints: 2580, currentBalance: 500000, lastPointUsage: { points: -300, service: 'Massage đá nóng' }, lastVoucher: { name: 'Giảm giá 15%', expiry: '2024-12-31' }, lastTopUp: { amount: 2000000, package: 'Gói Vàng' } },
  { id: 2, name: 'Trần Văn Bình', avatar: 'https://i.pravatar.cc/150?u=c2', code: 'KH002', currentPoints: 850, currentBalance: 0, lastPointUsage: { points: 50, service: 'Tích điểm' }, lastVoucher: null, lastTopUp: { amount: 1000000, package: 'Gói Bạc' } },
  { id: 3, name: 'Lê Thị Mai', avatar: 'https://i.pravatar.cc/150?u=c3', code: 'KH003', currentPoints: 420, currentBalance: 0, lastPointUsage: { points: -150, service: 'Massage chân' }, lastVoucher: { name: 'Miễn phí Trà', expiry: '2024-10-31' }, lastTopUp: null },
  { id: 4, name: 'Phạm Văn Dũng', avatar: 'https://i.pravatar.cc/150?u=c4', code: 'KH004', currentPoints: 50, currentBalance: 200000, lastPointUsage: { points: 50, service: 'Tích điểm' }, lastVoucher: null, lastTopUp: { amount: 500000, package: 'Nạp lẻ' } },
  { id: 5, name: 'Hoàng Thị Thu', avatar: 'https://i.pravatar.cc/150?u=c5', code: 'KH005', currentPoints: 3120, currentBalance: 1500000, lastPointUsage: { points: -1000, service: 'Thanh toán' }, lastVoucher: { name: 'Giảm giá 500k', expiry: '2024-11-30' }, lastTopUp: { amount: 5000000, package: 'Gói Bạch Kim' } },
];

const menuItemsData = [
  { id: 1, name: 'Massage Thái truyền thống', category: 'Dịch vụ Massage', duration: 60, price: 500000, points: 5000, description: 'Kỹ thuật massage cổ truyền của Thái Lan giúp giảm căng cơ.' },
  { id: 2, name: 'Massage đá nóng', category: 'Dịch vụ Massage', duration: 90, price: 750000, points: 7500, description: 'Sử dụng đá bazan nóng để thư giãn sâu và cải thiện tuần hoàn máu.' },
  { id: 3, name: 'Trị liệu Cổ-Vai-Gáy', category: 'Dịch vụ Massage', duration: 45, price: 450000, points: 4500, description: 'Tập trung vào các vùng cơ bị căng thẳng ở cổ, vai, và gáy.' },
  { id: 6, name: 'Gói thư giãn toàn diện', category: 'Dịch vụ Massage', duration: 120, price: 1200000, points: 12000, description: 'Kết hợp nhiều phương pháp massage để mang lại trải nghiệm thư giãn tối đa.' },
  { id: 10, name: 'Tinh dầu sả chanh (50ml)', category: 'Sản phẩm', price: 250000, points: 250, description: 'Tinh dầu thiên nhiên nguyên chất, giúp thư giãn tinh thần.' },
  { id: 11, name: 'Bộ đá massage nóng 12 viên', category: 'Sản phẩm', price: 850000, points: 850, description: 'Bộ đá bazan chuyên dụng cho liệu pháp massage tại nhà.' },
  { id: 20, name: 'Sử dụng Voucher giảm 15%', category: 'Sử dụng điểm & vé', type: 'voucher', description: 'Áp dụng giảm giá 15% cho tổng hóa đơn dịch vụ.' },
  { id: 21, name: 'Thanh toán toàn bộ bằng điểm', category: 'Sử dụng điểm & vé', type: 'points', description: 'Dùng điểm tích lũy để thanh toán cho hóa đơn hiện tại.' },
];

const packagesData = [
  { id: 1, name: 'Gói Bạc', price: 1000000, value: 1100000, description: 'Tặng thêm 100.000đ' },
  { id: 2, name: 'Gói Vàng', price: 2000000, value: 2300000, description: 'Tặng thêm 300.000đ' },
  { id: 3, name: 'Gói Bạch Kim', price: 5000000, value: 6000000, description: 'Tặng thêm 1.000.000đ' },
  { id: 4, name: 'Gói Kim Cương', price: 10000000, value: 12500000, description: 'Tặng thêm 2.500.000đ' },
];

const vouchersData = [
    { id: 'V01', name: 'Giảm giá 15%', description: 'Giảm 15% cho hóa đơn dịch vụ tiếp theo.' },
    { id: 'V02', name: 'Miễn phí Trà thảo dược', description: 'Tặng 1 ly trà thảo dược miễn phí.' },
    { id: 'V03', name: 'Giảm giá 500k', description: 'Giảm 500.000đ cho gói dịch vụ > 2.000.000đ.' },
];


const formatCurrency = (value) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
const formatPoints = (value) => `${(value || 0).toLocaleString('vi-VN')} điểm`;

const ReceiptView = ({ receipt, onNewTransaction, systemSettings }) => {
    if (!receipt) return null;

    const { customer, items, summary, paymentMethod, balances } = receipt;

    return (
         <div className="receipt-container">
            <div className="receipt-header">
                <Logo />
                <h3>{systemSettings.companyName}</h3>
                <p>{systemSettings.address} | SĐT: {systemSettings.phone}</p>
            </div>

            <div className="receipt-section">
                <h4>Thông tin giao dịch</h4>
                <div className="receipt-details-grid">
                    <div><span>Mã HĐ:</span> {summary.invoiceId}</div>
                    <div><span>Ngày:</span> {summary.date}</div>
                    <div><span>Khách hàng:</span> {customer.name} ({customer.code})</div>
                    <div><span>Thu ngân:</span> Tên Nhân Viên (NV001)</div>
                </div>
            </div>

            <div className="receipt-section">
                <h4>Chi tiết hóa đơn</h4>
                <table className="receipt-items-table">
                    <thead>
                        <tr>
                            <th>Tên sản phẩm/dịch vụ</th>
                            <th className="text-right">Đơn giá</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map(item => (
                            <tr key={item.cartItemId}>
                                <td className="item-name">{item.name}</td>
                                <td className="text-right">{formatCurrency(item.price || 0)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                 <div className="receipt-summary-container">
                    <div className="receipt-summary">
                         <div className="summary-row">
                            <span>Tạm tính</span>
                            <span>{formatCurrency(summary.subtotal)}</span>
                        </div>
                        <div className="summary-row">
                            <span>Giảm giá</span>
                            <span>- {formatCurrency(summary.discount)}</span>
                        </div>
                         <div className="summary-row">
                            <span>Thuế VAT ({systemSettings.taxRate}%)</span>
                            <span>{formatCurrency(summary.tax)}</span>
                        </div>
                        <div className="summary-row total">
                            <span>Khách phải trả</span>
                            <span>{formatCurrency(summary.total)}</span>
                        </div>
                         <div className="summary-row">
                            <span>Thanh toán bằng</span>
                            <span>{paymentMethod}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="receipt-section">
                <h4>Số dư sau giao dịch</h4>
                <div className="balance-update-grid">
                    <div className="label">Số dư tài khoản</div>
                    <div className="header">Trước GD</div>
                    <div className="header"></div>
                    <div className="header">Sau GD</div>
                    <div className="value">{formatCurrency(balances.balanceBefore)}</div>
                    <div className="arrow"><span className="material-symbols-outlined">arrow_right_alt</span></div>
                    <div className="value">{formatCurrency(balances.balanceAfter)}</div>
                    
                    <div className="label">Điểm tích lũy</div>
                    <div className="header">Trước GD</div>
                    <div className="header"></div>
                    <div className="header">Sau GD</div>
                    <div className="value">{formatPoints(balances.pointsBefore)}</div>
                    <div className="arrow"><span className="material-symbols-outlined">arrow_right_alt</span></div>
                    <div className="value">{formatPoints(balances.pointsAfter)}</div>
                </div>
            </div>

            <div className="receipt-footer">
                <p>{systemSettings.invoiceFooterNote}</p>
                <div className="receipt-actions">
                    <button className="action-button secondary" onClick={() => window.print()}>
                        <span className="material-symbols-outlined">print</span> In hóa đơn
                    </button>
                    <button className="action-button primary" onClick={onNewTransaction}>
                        <span className="material-symbols-outlined">add</span> Giao dịch mới
                    </button>
                </div>
            </div>
        </div>
    );
};


const ServiceMenu = ({ customer, onBack, onAttemptCheckout }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [activeTab, setActiveTab] = useState('all');
    const [cart, setCart] = useState([]);
    const [activePaymentMethod, setActivePaymentMethod] = useState('card');

    const menuCategories = ['all', ...Array.from(new Set(menuItemsData.map(item => item.category)))];

    const filteredMenuItems = useMemo(() => {
        return menuItemsData
            .filter(item => activeTab === 'all' || item.category === activeTab)
            .filter(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()));
    }, [activeTab, searchTerm]);

    const handleAddToCart = (item) => {
        setCart(prevCart => [...prevCart, { ...item, cartItemId: Date.now() + Math.random() }]);
    };

    const handleRemoveFromCart = (cartItemId) => {
        setCart(prevCart => prevCart.filter(item => item.cartItemId !== cartItemId));
    };

    const cartSubtotal = useMemo(() => {
        return cart.reduce((total, item) => total + (item.price || 0), 0);
    }, [cart]);
    
    const discount = 0; // Placeholder for discount logic
    const cartTotal = cartSubtotal - discount;

    // Assuming a redemption rate of 100 VND = 1 point
    const totalPointsRequired = useMemo(() => Math.ceil(cartTotal / 100), [cartTotal]);

    const paymentMethods = [
        { id: 'card', label: 'Thẻ' },
        { id: 'points', label: 'Dùng điểm', disabled: customer.currentPoints < totalPointsRequired },
    ];
    
    const handleCheckoutClick = () => {
        onAttemptCheckout(cart, activePaymentMethod, cartTotal, totalPointsRequired);
    };

    return (
        <>
            <div className="page-header">
                <h2>Chọn dịch vụ cho khách hàng</h2>
            </div>
            <div className="page-container">
                <div className="service-menu-header">
                    <div className="customer-info">
                        <button className="action-button secondary" onClick={onBack} style={{marginRight: '1rem'}}>
                            <span className="material-symbols-outlined">arrow_back</span>
                            Quay lại
                        </button>
                        <div>
                             <div className="name">{customer.name}</div>
                             <div className="code">{customer.code}</div>
                        </div>
                    </div>
                    <div className="customer-balance">
                        <span>Điểm: {formatPoints(customer.currentPoints)}</span>
                        <span>Số dư: {formatCurrency(customer.currentBalance)}</span>
                    </div>
                </div>
                
                <div className="service-and-cart-layout">
                    <div className="service-menu-container">
                        <div className="toolbar">
                            <div className="service-menu-tabs">
                                {menuCategories.map(cat => (
                                    <button 
                                        key={cat} 
                                        className={activeTab === cat ? 'active' : ''}
                                        onClick={() => setActiveTab(cat)}
                                    >
                                        {cat === 'all' ? 'Tất cả' : cat}
                                    </button>
                                ))}
                            </div>
                            <div className="search-wrapper">
                                <span className="material-symbols-outlined icon">search</span>
                                <input
                                    type="text"
                                    className="search-input"
                                    placeholder="Tìm dịch vụ, sản phẩm..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="service-menu-grid">
                            {filteredMenuItems.map(item => (
                                <div className="service-menu-card" key={item.id}>
                                    <div className="service-menu-card-body">
                                        <h4 className="name">{item.name}</h4>
                                        <p className="description">{item.description}</p>
                                        <div className="details">
                                            {item.price !== undefined && <span className="price">{formatCurrency(item.price)}</span>}
                                            {item.points && <span className="points">{formatPoints(item.points)}</span>}
                                        </div>
                                    </div>
                                    <div className="service-menu-card-footer">
                                        <button className="action-button primary" onClick={() => handleAddToCart(item)} disabled={item.type === 'points' && cart.some(ci => ci.type === 'points')}>
                                            <span className="material-symbols-outlined">add_shopping_cart</span>
                                            Chọn
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    
                    <div className="cart-container">
                        <h3>Giỏ hàng</h3>
                        <div className="cart-items">
                            {cart.length === 0 ? (
                                <p className="empty-cart-message">Giỏ hàng trống</p>
                            ) : (
                                cart.map(item => (
                                    <div className="cart-item" key={item.cartItemId}>
                                        <div className="cart-item-details">
                                            <div className="name">{item.name}</div>
                                            <div className="price">{formatCurrency(item.price || 0)}</div>
                                        </div>
                                        <button className="cart-item-remove-btn" onClick={() => handleRemoveFromCart(item.cartItemId)} aria-label={`Xóa ${item.name}`}>
                                            <span className="material-symbols-outlined">close</span>
                                        </button>
                                    </div>
                                ))
                            )}
                        </div>
                        
                        {cart.length > 0 && (
                          <>
                            <div className="cart-summary">
                                <div className="summary-row">
                                    <span>Tạm tính</span>
                                    <span>{formatCurrency(cartSubtotal)}</span>
                                </div>
                                <div className="summary-row">
                                    <span>Giảm giá</span>
                                    <span>- {formatCurrency(discount)}</span>
                                </div>
                                <div className="summary-row total">
                                    <span>Tổng cộng</span>
                                    <span>{formatCurrency(cartTotal)}</span>
                                </div>
                            </div>

                            <div className="payment-methods">
                                <h4>Phương thức thanh toán</h4>
                                <div className="payment-options">
                                    {paymentMethods.map(method => (
                                         <button 
                                            key={method.id} 
                                            className={`payment-option-btn ${activePaymentMethod === method.id ? 'active' : ''}`}
                                            onClick={() => setActivePaymentMethod(method.id)}
                                            disabled={method.disabled}
                                         >
                                            {method.label}
                                         </button>
                                    ))}
                                </div>
                            </div>
                            
                            <button className="action-button primary checkout-button" onClick={handleCheckoutClick} disabled={cart.length === 0}>
                                Thanh toán
                            </button>
                          </>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};


export const PointsVouchers = () => {
    const [customers, setCustomers] = useState(pointsVouchersData);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(10);

    const [viewMode, setViewMode] = useState('list'); // 'list', 'menu', 'receipt'
    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const [isConfirmModalOpen, setConfirmModalOpen] = useState(false);
    const [transactionData, setTransactionData] = useState(null);
    const [receiptData, setReceiptData] = useState(null);

    const [actionModal, setActionModal] = useState({ isOpen: false, type: null, data: null });
    const [selectedPackageId, setSelectedPackageId] = useState(packagesData[0]?.id);
    const [selectedVoucherId, setSelectedVoucherId] = useState(vouchersData[0]?.id);
    
    // This would typically come from a global state or API call
    const [systemSettings, setSystemSettings] = useState({
        companyName: 'THERAPIST',
        address: '123 Đường ABC, Phường X, Quận Y, TP. HCM',
        phone: '0123 456 789',
        taxRate: 10, // 10%
        invoiceFooterNote: 'Cảm ơn quý khách đã sử dụng dịch vụ. Hẹn gặp lại!',
    });

    useEffect(() => {
      const modalIsOpen = isConfirmModalOpen || actionModal.isOpen;
      if (modalIsOpen) {
        document.body.classList.add('modal-open');
      } else {
        document.body.classList.remove('modal-open');
      }
    }, [isConfirmModalOpen, actionModal.isOpen]);

    const handleSelectCustomer = (customer) => {
        setSelectedCustomer(customer);
        setViewMode('menu');
    }

    const handleBackToList = () => {
        setSelectedCustomer(null);
        setViewMode('list');
    }
    
    const handleAttemptCheckout = (cart, paymentMethodId, cartSubtotal, pointsRequired) => {
        if (paymentMethodId === 'points' && selectedCustomer.currentPoints < pointsRequired) {
            alert('Điểm tích lũy không đủ để thực hiện thanh toán này.');
            return;
        }
        
        const taxAmount = cartSubtotal * (systemSettings.taxRate / 100);
        const totalAmount = cartSubtotal + taxAmount;

        const paymentMethodLabels = {
            card: 'Thẻ',
            points: 'Điểm tích lũy'
        };

        const data = {
            customer: selectedCustomer,
            items: cart,
            summary: {
                subtotal: cartSubtotal,
                discount: 0,
                tax: taxAmount,
                total: totalAmount,
                invoiceId: `HD${Date.now()}`,
                date: new Date().toLocaleString('vi-VN')
            },
            paymentMethod: paymentMethodLabels[paymentMethodId],
            paymentMethodId: paymentMethodId
        };
        
        setTransactionData(data);
        setConfirmModalOpen(true);
    };
    
    const handleConfirmPayment = () => {
        if (!transactionData) return;

        const { customer, summary, paymentMethodId } = transactionData;
        const total = summary.total;
        
        const balanceAfter = customer.currentBalance; // Balance is not used for payment anymore
        let pointsAfter = customer.currentPoints;

        // Rate: 1000 VND spent = 1 point earned
        const pointsToEarn = Math.floor(total / 1000);
        // Rate: 1 point = 100 VND for redemption
        const pointsToRedeem = Math.ceil(total / 100);

        if (paymentMethodId === 'points') {
            pointsAfter -= pointsToRedeem;
        } else { // 'card' payment
            pointsAfter += pointsToEarn;
        }

        const finalReceiptData = {
            ...transactionData,
            balances: {
                balanceBefore: customer.currentBalance,
                balanceAfter,
                pointsBefore: customer.currentPoints,
                pointsAfter
            }
        };
        
        setReceiptData(finalReceiptData);
        
        setCustomers(prevCustomers => prevCustomers.map(c => 
            c.id === customer.id 
                ? { ...c, 
                    currentBalance: finalReceiptData.balances.balanceAfter,
                    currentPoints: finalReceiptData.balances.pointsAfter
                  }
                : c
        ));
        
        setConfirmModalOpen(false);
        setTransactionData(null);
        setViewMode('receipt');
    };
    
    const handleNewTransaction = () => {
        setViewMode('list');
        setSelectedCustomer(null);
        setReceiptData(null);
    }
    
    const handleOpenActionModal = (type, customer) => {
        setActionModal({ isOpen: true, type: type, data: customer });
    };

    const handleCloseActionModal = () => {
        setActionModal({ isOpen: false, type: null, data: null });
    };

    const handleConfirmTopUp = () => {
        const selectedPackage = packagesData.find(p => p.id === selectedPackageId);
        if (!selectedPackage || !actionModal.data) return;

        setCustomers(prev => prev.map(c => 
            c.id === actionModal.data.id
            ? { ...c, currentBalance: c.currentBalance + selectedPackage.value }
            : c
        ));
        handleCloseActionModal();
    };

    const handleConfirmGiveVoucher = () => {
        const selectedVoucher = vouchersData.find(v => v.id === selectedVoucherId);
         if (!selectedVoucher || !actionModal.data) return;

        setCustomers(prev => prev.map(c => 
            c.id === actionModal.data.id
            ? { ...c, lastVoucher: { name: selectedVoucher.name, expiry: 'N/A' } }
            : c
        ));
        handleCloseActionModal();
    };

    const filteredCustomers = useMemo(() => {
        return customers.filter(cust =>
            cust.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            cust.code.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [customers, searchTerm]);

    const paginatedCustomers = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        return filteredCustomers.slice(startIndex, startIndex + itemsPerPage);
    }, [filteredCustomers, currentPage, itemsPerPage]);

    const totalPages = Math.ceil(filteredCustomers.length / itemsPerPage);

    const CustomerListView = () => (
      <>
        <div className="page-header">
            <h2>Quản lý điểm & vé</h2>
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
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
            </div>
            <div className="employee-table-wrapper">
                <table className="employee-table">
                    <thead>
                        <tr>
                            <th>Khách hàng</th>
                            <th>Số dư hiện tại</th>
                            <th>Sử dụng điểm gần nhất</th>
                            <th>Nạp tiền gần nhất</th>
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
                                        <span className="name" style={{color: 'var(--brand-green)'}}>{formatPoints(cust.currentPoints)}</span>
                                        <span className="code">{formatCurrency(cust.currentBalance)}</span>
                                    </div>
                                </td>
                                <td>
                                  {cust.lastPointUsage ? (
                                    <div className="user-cell-info">
                                        <span className="name" style={{color: cust.lastPointUsage.points < 0 ? 'var(--red)' : 'var(--green)'}}>
                                            {cust.lastPointUsage.points > 0 ? '+' : ''}{formatPoints(cust.lastPointUsage.points)}
                                        </span>
                                        <span className="code">{cust.lastPointUsage.service}</span>
                                    </div>
                                  ) : 'Chưa có'}
                                </td>
                                <td>
                                  {cust.lastTopUp ? (
                                    <div className="user-cell-info">
                                        <span className="name">{formatCurrency(cust.lastTopUp.amount)}</span>
                                        <span className="code">{cust.lastTopUp.package}</span>
                                    </div>
                                  ) : 'Chưa có'}
                                </td>
                                <td className="table-actions">
                                    <button onClick={() => handleOpenActionModal('topUp', cust)} aria-label={`Nạp tiền cho ${cust.name}`}>
                                        <span className="material-symbols-outlined">add_card</span>
                                    </button>
                                     <button onClick={() => handleOpenActionModal('giveVoucher', cust)} aria-label={`Tặng vé cho ${cust.name}`}>
                                        <span className="material-symbols-outlined">redeem</span>
                                    </button>
                                    <button onClick={() => handleSelectCustomer(cust)} aria-label={`Chọn dịch vụ cho ${cust.name}`}>
                                        <span className="material-symbols-outlined">visibility</span>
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
                    {Math.min(currentPage * itemsPerPage, filteredCustomers.length)} trên {filteredCustomers.length}
                </div>
                <div className="pagination-nav">
                    <button onClick={() => setCurrentPage(1)} disabled={currentPage === 1}>« Đầu</button>
                    <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}>‹ Trước</button>
                     <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}>Sau ›</button>
                     <button onClick={() => setCurrentPage(totalPages)} disabled={currentPage === totalPages}>Cuối »</button>
                </div>
            </div>
        </div>
      </>
    );

    const renderView = () => {
      switch(viewMode) {
        case 'menu':
          return selectedCustomer && <ServiceMenu customer={selectedCustomer} onBack={handleBackToList} onAttemptCheckout={handleAttemptCheckout} />;
        case 'receipt':
          return receiptData && <ReceiptView receipt={receiptData} onNewTransaction={handleNewTransaction} systemSettings={systemSettings} />;
        case 'list':
        default:
          return <CustomerListView />;
      }
    };

    return (
        <>
            {renderView()}

            {isConfirmModalOpen && transactionData && (
                <Modal
                    isOpen={isConfirmModalOpen}
                    onClose={() => setConfirmModalOpen(false)}
                    title="Xác nhận thanh toán"
                >
                    <div className="confirm-payment">
                        <p>Vui lòng xác nhận thanh toán cho khách hàng <strong>{transactionData.customer.name}</strong> với tổng số tiền:</p>
                        <p className="total-amount">{formatCurrency(transactionData.summary.total)}</p>
                        <p>Phương thức thanh toán: <strong>{transactionData.paymentMethod}</strong>.</p>
                        <div className="modal-footer">
                            <button className="action-button secondary" onClick={() => setConfirmModalOpen(false)}>Hủy</button>
                            <button className="action-button primary" onClick={handleConfirmPayment}>Xác nhận</button>
                        </div>
                    </div>
                </Modal>
            )}
            
            {actionModal.isOpen && (
                <Modal
                    isOpen={actionModal.isOpen}
                    onClose={handleCloseActionModal}
                    title={
                        actionModal.type === 'topUp' 
                        ? `Nạp tiền cho ${actionModal.data?.name}`
                        : `Tặng vé cho ${actionModal.data?.name}`
                    }
                >
                    {actionModal.type === 'topUp' && (
                        <div className="action-modal-content">
                            <p>Chọn một gói nạp tiền bên dưới:</p>
                            <div className="modal-list">
                                {packagesData.map(pkg => (
                                    <div key={pkg.id} className="modal-list-item">
                                        <input 
                                            type="radio" 
                                            id={`pkg-${pkg.id}`} 
                                            name="package" 
                                            value={pkg.id}
                                            checked={selectedPackageId === pkg.id}
                                            onChange={() => setSelectedPackageId(pkg.id)}
                                        />
                                        <label htmlFor={`pkg-${pkg.id}`}>
                                            <span className="name">{pkg.name} - {formatCurrency(pkg.price)}</span>
                                            <span className="details">Giá trị: {formatCurrency(pkg.value)} ({pkg.description})</span>
                                        </label>
                                    </div>
                                ))}
                            </div>
                            <div className="modal-footer">
                                <button className="action-button secondary" onClick={handleCloseActionModal}>Hủy</button>
                                <button className="action-button primary" onClick={handleConfirmTopUp}>Xác nhận nạp tiền</button>
                            </div>
                        </div>
                    )}
                    {actionModal.type === 'giveVoucher' && (
                        <div className="action-modal-content">
                            <p>Chọn một vé để tặng cho khách hàng:</p>
                            <div className="modal-list">
                                {vouchersData.map(voucher => (
                                    <div key={voucher.id} className="modal-list-item">
                                        <input 
                                            type="radio" 
                                            id={`voucher-${voucher.id}`} 
                                            name="voucher" 
                                            value={voucher.id}
                                            checked={selectedVoucherId === voucher.id}
                                            onChange={() => setSelectedVoucherId(voucher.id)}
                                        />
                                        <label htmlFor={`voucher-${voucher.id}`}>
                                            <span className="name">{voucher.name}</span>
                                            <span className="details">{voucher.description}</span>
                                        </label>
                                    </div>
                                ))}
                            </div>
                            <div className="modal-footer">
                                <button className="action-button secondary" onClick={handleCloseActionModal}>Hủy</button>
                                <button className="action-button primary" onClick={handleConfirmGiveVoucher}>Xác nhận tặng</button>
                            </div>
                        </div>
                    )}
                </Modal>
            )}
        </>
    );
};