import { useState, useMemo, useEffect } from 'react';
import { Modal } from '../Modal';
import { Logo } from '../Logo';
import { useLanguage } from '../../contexts/LanguageContext';

const createPointsVouchersData = (t, language) => [
  { id: 1, name: '伊藤 さくら', avatar: 'https://i.pravatar.cc/150?u=c1', code: 'KH001', currentPoints: 2580, currentBalance: language === 'jp' ? 50000 : 8000000, lastPointUsage: { points: -300, service: t('services.data.hotStone') }, lastVoucher: { name: t('vouchers.data.discount15'), expiry: '2024-12-31' }, lastTopUp: { amount: language === 'jp' ? 20000 : 3200000, package: t('packages.data.gold') } },
  { id: 2, name: '加藤 健', avatar: 'https://i.pravatar.cc/150?u=c2', code: 'KH002', currentPoints: 850, currentBalance: 0, lastPointUsage: { points: 50, service: t('history.types.points_earn') }, lastVoucher: null, lastTopUp: { amount: language === 'jp' ? 10000 : 1600000, package: t('packages.data.silver') } },
  { id: 3, name: '山田 優子', avatar: 'https://i.pravatar.cc/150?u=c3', code: 'KH003', currentPoints: 420, currentBalance: 0, lastPointUsage: { points: -150, service: t('services.data.herbalFoot') }, lastVoucher: { name: t('vouchers.data.freeTea'), expiry: '2024-10-31' }, lastTopUp: null },
  { id: 4, name: '木村 拓也', avatar: 'https://i.pravatar.cc/150?u=c4', code: 'KH004', currentPoints: 50, currentBalance: language === 'jp' ? 20000 : 3200000, lastPointUsage: { points: 50, service: t('history.types.points_earn') }, lastVoucher: null, lastTopUp: { amount: language === 'jp' ? 5000 : 800000, package: t('pos.individualCharge') } },
  { id: 5, name: '吉田 あゆみ', avatar: 'https://i.pravatar.cc/150?u=c5', code: 'KH005', currentPoints: 3120, currentBalance: language === 'jp' ? 150000 : 24000000, lastPointUsage: { points: -1000, service: t('history.types.payment') }, lastVoucher: { name: t('vouchers.data.discount5000'), expiry: '2024-11-30' }, lastTopUp: { amount: language === 'jp' ? 50000 : 8000000, package: t('packages.data.platinum') } },
];

const createMenuItemsData = (t, language) => [
  { id: 1, name: t('services.data.thai'), categoryKey: 'body', duration: 60, price: language === 'jp' ? 5000 : 800000, points: 500, description: t('services.descriptions.thai') },
  { id: 2, name: t('services.data.hotStone'), categoryKey: 'body', duration: 90, price: language === 'jp' ? 7500 : 1200000, points: 750, description: t('services.descriptions.hotStone') },
  { id: 3, name: t('services.data.neckShoulder'), categoryKey: 'body', duration: 45, price: language === 'jp' ? 4500 : 720000, points: 450, description: t('services.descriptions.neckShoulder') },
  { id: 6, name: t('services.data.package'), categoryKey: 'body', duration: 120, price: language === 'jp' ? 12000 : 1920000, points: 1200, description: t('services.descriptions.package') },
  { id: 10, name: t('reports.lemongrassOil'), categoryKey: 'product', price: language === 'jp' ? 2500 : 400000, points: 25, description: t('services.descriptions.lemongrassOil') },
  { id: 11, name: t('services.data.hotStoneSet'), categoryKey: 'product', price: language === 'jp' ? 8500 : 1360000, points: 85, description: t('services.descriptions.hotStoneSet') },
  { id: 20, name: t('vouchers.data.discount15'), categoryKey: 'voucher', type: 'voucher', description: t('services.descriptions.discount15') },
  { id: 21, name: t('services.data.fullPoints'), categoryKey: 'voucher', type: 'points', description: t('services.descriptions.fullPoints') },
];

const createPackagesData = (t, language) => [
    { id: 1, name: t('packages.data.silver'), price: language === 'jp' ? 10000 : 1600000, value: language === 'jp' ? 11000 : 1760000, description: t('packages.data.bonus', { amount: language === 'jp' ? '1,000円' : '160,000₫' }) },
    { id: 2, name: t('packages.data.gold'), price: language === 'jp' ? 20000 : 3200000, value: language === 'jp' ? 23000 : 3680000, description: t('packages.data.bonus', { amount: language === 'jp' ? '3,000円' : '480,000₫' }) },
    { id: 3, name: t('packages.data.platinum'), price: language === 'jp' ? 50000 : 8000000, value: language === 'jp' ? 60000 : 9600000, description: t('packages.data.bonus', { amount: language === 'jp' ? '10,000円' : '1,600,000₫' }) },
    { id: 4, name: t('packages.data.diamond'), price: language === 'jp' ? 100000 : 16000000, value: language === 'jp' ? 125000 : 20000000, description: t('packages.data.bonus', { amount: language === 'jp' ? '25,000円' : '4,000,000₫' }) },
];

const createVouchersData = (t) => [
    { id: 'V01', name: t('vouchers.data.discount15'), description: t('vouchers.descriptions.discount15') },
    { id: 'V02', name: t('vouchers.data.freeTea'), description: t('vouchers.descriptions.freeTea') },
    { id: 'V03', name: t('vouchers.data.discount5000'), description: t('vouchers.descriptions.discount5000') },
];


const ReceiptView = ({ t, formatCurrency, formatPoints, receipt, onNewTransaction, systemSettings }) => {
    if (!receipt) return null;
    const { customer, items, summary, paymentMethod, balances } = receipt;
    return (
         <div className="receipt-container">
            <div className="receipt-header">
                <Logo />
                <h3>{systemSettings.companyName}</h3>
                <p>{systemSettings.address} | {t('pos.phoneLabel')}: {systemSettings.phone}</p>
            </div>
            <div className="receipt-section">
                <h4>{t('pos.receipt.transactionInfo')}</h4>
                <div className="receipt-details-grid">
                    <div><span>{t('pos.receipt.invoiceId')}:</span> {summary.invoiceId}</div>
                    <div><span>{t('pos.receipt.date')}:</span> {summary.date}</div>
                    <div><span>{t('pos.receipt.customer')}:</span> {customer.name} ({customer.code})</div>
                    <div><span>{t('pos.receipt.staff')}:</span> Tanaka Taro (NV001)</div>
                </div>
            </div>
            <div className="receipt-section">
                <h4>{t('pos.receipt.invoiceDetails')}</h4>
                <table className="receipt-items-table">
                    <thead>
                        <tr>
                            <th>{t('pos.receipt.item')}</th>
                            <th className="text-right">{t('pos.receipt.price')}</th>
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
                            <span>{t('pos.cart.subtotal')}</span>
                            <span>{formatCurrency(summary.subtotal)}</span>
                        </div>
                        <div className="summary-row">
                            <span>{t('pos.cart.discount')}</span>
                            <span>- {formatCurrency(summary.discount)}</span>
                        </div>
                         <div className="summary-row">
                            <span>{t('pos.cart.tax')} ({systemSettings.taxRate}%)</span>
                            <span>{formatCurrency(summary.tax)}</span>
                        </div>
                        <div className="summary-row total">
                            <span>{t('pos.cart.total')}</span>
                            <span>{formatCurrency(summary.total)}</span>
                        </div>
                         <div className="summary-row">
                            <span>{t('pos.cart.paymentMethod')}</span>
                            <span>{paymentMethod}</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="receipt-section">
                <h4>{t('pos.receipt.balanceAfter')}</h4>
                <div className="balance-update-grid">
                    <div className="label">{t('pos.receipt.accountBalance')}</div>
                    <div className="header">{t('pos.receipt.before')}</div>
                    <div className="header"></div>
                    <div className="header">{t('pos.receipt.after')}</div>
                    <div className="value">{formatCurrency(balances.balanceBefore)}</div>
                    <div className="arrow"><span className="material-symbols-outlined">arrow_right_alt</span></div>
                    <div className="value">{formatCurrency(balances.balanceAfter)}</div>
                    <div className="label">{t('pos.receipt.pointsBalance')}</div>
                    <div className="header">{t('pos.receipt.before')}</div>
                    <div className="header"></div>
                    <div className="header">{t('pos.receipt.after')}</div>
                    <div className="value">{formatPoints(balances.pointsBefore)}</div>
                    <div className="arrow"><span className="material-symbols-outlined">arrow_right_alt</span></div>
                    <div className="value">{formatPoints(balances.pointsAfter)}</div>
                </div>
            </div>
            <div className="receipt-footer">
                <p>{systemSettings.invoiceFooterNote}</p>
                <div className="receipt-actions">
                    <button className="action-button secondary" onClick={() => window.print()}>
                        <span className="material-symbols-outlined">print</span> {t('pos.receipt.print')}
                    </button>
                    <button className="action-button primary" onClick={onNewTransaction}>
                        <span className="material-symbols-outlined">add</span> {t('pos.receipt.newTransaction')}
                    </button>
                </div>
            </div>
        </div>
    );
};

const ServiceMenu = ({ customer, onBack, onAttemptCheckout, systemSettings }) => {
    const { t, language, formatCurrency, formatPoints } = useLanguage();
    const [searchTerm, setSearchTerm] = useState('');
    const [activeTab, setActiveTab] = useState('all');
    const [cart, setCart] = useState([]);
    const [activePaymentMethod, setActivePaymentMethod] = useState('card');
    
    const menuItemsData = useMemo(() => createMenuItemsData(t, language), [t, language]);
    const menuCategories = useMemo(() => [
        { key: 'all', label: t('pos.menu.all') },
        { key: 'body', label: t('services.categories.body') },
        { key: 'product', label: t('pos.menu.products') },
        { key: 'voucher', label: t('pos.menu.vouchers') },
    ], [t]);

    const filteredMenuItems = useMemo(() => {
        return menuItemsData
            .filter(item => activeTab === 'all' || item.categoryKey === activeTab)
            .filter(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()));
    }, [activeTab, searchTerm, menuItemsData]);

    const handleAddToCart = (item) => setCart(prev => [...prev, { ...item, cartItemId: Date.now() + Math.random() }]);
    const handleRemoveFromCart = (cartItemId) => setCart(prev => prev.filter(item => item.cartItemId !== cartItemId));

    const cartSubtotal = useMemo(() => cart.reduce((total, item) => total + (item.price || 0), 0), [cart]);
    const totalBeforeTax = cartSubtotal - 0; // discount placeholder
    const taxAmount = totalBeforeTax * (systemSettings.taxRate / 100);
    const cartTotal = totalBeforeTax + taxAmount;
    const totalPointsRequired = Math.ceil(cartTotal / systemSettings.pointsRedeemRate);

    const paymentMethods = [
        { id: 'card', label: t('pos.paymentMethods.card'), disabled: false },
        { id: 'points', label: t('pos.paymentMethods.points'), disabled: customer.currentPoints < totalPointsRequired },
    ];
    
    return (
        <>
            <div className="page-header"><h2>{t('pos.menu.title')}</h2></div>
            <div className="page-container">
                <div className="service-menu-header">
                    <div className="customer-info">
                        <button className="action-button secondary" onClick={onBack} style={{marginRight: '1rem'}}>
                            <span className="material-symbols-outlined">arrow_back</span>{t('common.back')}
                        </button>
                        <div><div className="name">{customer.name}</div><div className="code">{customer.code}</div></div>
                    </div>
                    <div className="customer-balance">
                        <span>{t('pos.menu.points')}: {formatPoints(customer.currentPoints)}</span>
                        <span>{t('pos.menu.balance')}: {formatCurrency(customer.currentBalance)}</span>
                    </div>
                </div>
                <div className="service-and-cart-layout">
                    <div className="service-menu-container">
                        <div className="toolbar">
                            <div className="service-menu-tabs">
                                {menuCategories.map(cat => <button key={cat.key} className={activeTab === cat.key ? 'active' : ''} onClick={() => setActiveTab(cat.key)}>{cat.label}</button>)}
                            </div>
                            <div className="search-wrapper">
                                <span className="material-symbols-outlined icon">search</span>
                                <input type="text" className="search-input" placeholder={t('pos.menu.searchPlaceholder')} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                            </div>
                        </div>
                        <div className="service-menu-grid">
                            {filteredMenuItems.map(item => (
                                <div className="service-menu-card" key={item.id}>
                                    <div className="service-menu-card-body">
                                        <h4 className="name">{item.name}</h4><p className="description">{item.description}</p>
                                        <div className="details">
                                            {item.price !== undefined && <span className="price">{formatCurrency(item.price)}</span>}
                                            {item.points && <span className="points">{formatPoints(item.points)}</span>}
                                        </div>
                                    </div>
                                    <div className="service-menu-card-footer">
                                        <button className="action-button primary" onClick={() => handleAddToCart(item)} disabled={item.type === 'points' && cart.some(ci => ci.type === 'points')}>
                                            <span className="material-symbols-outlined">add_shopping_cart</span>{t('pos.menu.select')}
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="cart-container">
                        <h3>{t('pos.cart.title')}</h3>
                        <div className="cart-items">
                            {cart.length === 0 ? <p className="empty-cart-message">{t('pos.cart.empty')}</p> : cart.map(item => (
                                <div className="cart-item" key={item.cartItemId}>
                                    <div className="cart-item-details">
                                        <div className="name">{item.name}</div><div className="price">{formatCurrency(item.price || 0)}</div>
                                    </div>
                                    <button className="cart-item-remove-btn" onClick={() => handleRemoveFromCart(item.cartItemId)} aria-label={t('aria.delete', {name: item.name})}><span className="material-symbols-outlined">close</span></button>
                                </div>
                            ))}
                        </div>
                        {cart.length > 0 && (<>
                            <div className="cart-summary">
                                <div className="summary-row"><span>{t('pos.cart.subtotal')}</span><span>{formatCurrency(cartSubtotal)}</span></div>
                                <div className="summary-row"><span>{t('pos.cart.discount')}</span><span>- {formatCurrency(0)}</span></div>
                                <div className="summary-row total"><span>{t('pos.cart.total')}</span><span>{formatCurrency(cartTotal)}</span></div>
                            </div>
                            <div className="payment-methods"><h4>{t('pos.cart.paymentMethod')}</h4>
                                <div className="payment-options">
                                    {paymentMethods.map(m => <button key={m.id} className={`payment-option-btn ${activePaymentMethod === m.id ? 'active' : ''}`} onClick={() => setActivePaymentMethod(m.id)} disabled={m.disabled}>{m.label}</button>)}
                                </div>
                            </div>
                            <button className="action-button primary checkout-button" onClick={() => onAttemptCheckout(cart, activePaymentMethod, cartSubtotal, totalPointsRequired)} disabled={cart.length === 0}>{t('pos.cart.checkout')}</button>
                        </>)}
                    </div>
                </div>
            </div>
        </>
    );
};

export const PointsVouchers = () => {
    const { t, language, formatCurrency, formatPoints } = useLanguage();
    const [customers, setCustomers] = useState(() => createPointsVouchersData(t, language));
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [viewMode, setViewMode] = useState('list');
    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const [isConfirmModalOpen, setConfirmModalOpen] = useState(false);
    const [transactionData, setTransactionData] = useState(null);
    const [receiptData, setReceiptData] = useState(null);
    const [actionModal, setActionModal] = useState({ isOpen: false, type: null, data: null });
    
    const packagesData = useMemo(() => createPackagesData(t, language), [t, language]);
    const vouchersData = useMemo(() => createVouchersData(t), [t]);
    
    const [selectedPackageId, setSelectedPackageId] = useState(packagesData[0]?.id);
    const [selectedVoucherId, setSelectedVoucherId] = useState(vouchersData[0]?.id);
    
    const [systemSettings, setSystemSettings] = useState({ taxRate: 10, pointsEarnRate: 100, pointsRedeemRate: 1 });

    useEffect(() => {
        setSystemSettings(prev => ({
            ...prev,
            companyName: t('system.defaults.companyName'),
            address: t('system.defaults.address'),
            phone: t('system.defaults.phone'),
            invoiceFooterNote: t('system.defaults.invoiceFooterNote')
        }));
    }, [t]);
    
    useEffect(() => {
        setCustomers(createPointsVouchersData(t, language));
    }, [t, language]);

    useEffect(() => { document.body.classList.toggle('modal-open', isConfirmModalOpen || actionModal.isOpen); }, [isConfirmModalOpen, actionModal.isOpen]);

    const handleSelectCustomer = (customer) => { setSelectedCustomer(customer); setViewMode('menu'); };
    const handleBackToList = () => { setSelectedCustomer(null); setViewMode('list'); };
    
    const handleAttemptCheckout = (cart, paymentMethodId, cartSubtotal, pointsRequired) => {
        if (paymentMethodId === 'points' && selectedCustomer.currentPoints < pointsRequired) { alert(t('pos.alerts.insufficientPoints')); return; }
        const taxAmount = cartSubtotal * (systemSettings.taxRate / 100);
        const data = {
            customer: selectedCustomer, items: cart,
            summary: { subtotal: cartSubtotal, discount: 0, tax: taxAmount, total: cartSubtotal + taxAmount, invoiceId: `HD${Date.now()}`, date: new Date().toLocaleString(language === 'jp' ? 'ja-JP' : 'vi-VN')},
            paymentMethod: t(`pos.paymentMethods.${paymentMethodId}`), paymentMethodId: paymentMethodId
        };
        setTransactionData(data); setConfirmModalOpen(true);
    };
    
    const handleConfirmPayment = () => {
        if (!transactionData) return;
        const { customer, summary, paymentMethodId } = transactionData;
        const total = summary.total;
        let pointsAfter = customer.currentPoints;
        if (paymentMethodId === 'points') {
            pointsAfter -= Math.ceil(total / systemSettings.pointsRedeemRate);
        } else {
            pointsAfter += Math.floor(total / systemSettings.pointsEarnRate);
        }
        const finalReceiptData = { ...transactionData, balances: { balanceBefore: customer.currentBalance, balanceAfter: customer.currentBalance, pointsBefore: customer.currentPoints, pointsAfter }};
        setReceiptData(finalReceiptData);
        setCustomers(prev => prev.map(c => c.id === customer.id ? { ...c, currentPoints: finalReceiptData.balances.pointsAfter } : c));
        setConfirmModalOpen(false); setTransactionData(null); setViewMode('receipt');
    };
    
    const handleNewTransaction = () => { setViewMode('list'); setSelectedCustomer(null); setReceiptData(null); };
    const handleOpenActionModal = (type, customer) => setActionModal({ isOpen: true, type, data: customer });
    const handleCloseActionModal = () => setActionModal({ isOpen: false, type: null, data: null });

    const handleConfirmTopUp = () => {
        const selectedPackage = packagesData.find(p => p.id === selectedPackageId);
        if (!selectedPackage || !actionModal.data) return;
        setCustomers(prev => prev.map(c => c.id === actionModal.data.id ? { ...c, currentBalance: c.currentBalance + selectedPackage.value } : c));
        handleCloseActionModal();
    };

    const handleConfirmGiveVoucher = () => {
        const selectedVoucher = vouchersData.find(v => v.id === selectedVoucherId);
        if (!selectedVoucher || !actionModal.data) return;
        setCustomers(prev => prev.map(c => c.id === actionModal.data.id ? { ...c, lastVoucher: { name: selectedVoucher.name, expiry: 'N/A' } } : c));
        handleCloseActionModal();
    };

    const filteredCustomers = useMemo(() => customers.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()) || c.code.toLowerCase().includes(searchTerm.toLowerCase())), [customers, searchTerm]);
    const itemsPerPage = 10;
    const paginatedCustomers = useMemo(() => filteredCustomers.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage), [filteredCustomers, currentPage]);
    const totalPages = Math.ceil(filteredCustomers.length / itemsPerPage);

    const CustomerListView = () => (
      <>
        <div className="page-header"><h2>{t('pos.list.title')}</h2></div>
        <div className="page-container">
            <div className="toolbar"><div className="toolbar-left">
                <div className="search-wrapper"><span className="material-symbols-outlined icon">search</span><input type="text" className="search-input" placeholder={t('pos.list.searchPlaceholder')} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} /></div>
            </div></div>
            <div className="employee-table-wrapper"><table className="employee-table">
                <thead><tr><th>{t('pos.list.customer')}</th><th>{t('pos.list.currentBalance')}</th><th>{t('pos.list.lastPointUsage')}</th><th>{t('pos.list.lastTopUp')}</th><th>{t('pos.list.actions')}</th></tr></thead>
                <tbody>{paginatedCustomers.map(c => (<tr key={c.id}>
                    <td><div className="user-cell"><img src={c.avatar} alt={c.name} className="user-avatar" /><div className="user-cell-info"><span className="name">{c.name}</span><span className="code">{c.code}</span></div></div></td>
                    <td><div className="user-cell-info"><span className="name" style={{color:'var(--brand-green)'}}>{formatPoints(c.currentPoints)}</span><span className="code">{formatCurrency(c.currentBalance)}</span></div></td>
                    <td>{c.lastPointUsage ? <div className="user-cell-info"><span className="name" style={{color:c.lastPointUsage.points < 0 ? 'var(--red)':'var(--green)'}}>{c.lastPointUsage.points > 0 ? '+':''}{formatPoints(c.lastPointUsage.points, false)}</span><span className="code">{c.lastPointUsage.service}</span></div>:t('common.none')}</td>
                    <td>{c.lastTopUp ? <div className="user-cell-info"><span className="name">{formatCurrency(c.lastTopUp.amount)}</span><span className="code">{c.lastTopUp.package}</span></div>:t('common.none')}</td>
                    <td className="table-actions"><button onClick={()=>handleOpenActionModal('topUp',c)} aria-label={t('aria.topUp',{name:c.name})}><span className="material-symbols-outlined">add_card</span></button><button onClick={()=>handleOpenActionModal('giveVoucher',c)} aria-label={t('aria.giveVoucher',{name:c.name})}><span className="material-symbols-outlined">redeem</span></button><button onClick={()=>handleSelectCustomer(c)} aria-label={t('aria.selectService',{name:c.name})}><span className="material-symbols-outlined">visibility</span></button></td>
                </tr>))}</tbody>
            </table></div>
             <div className="pagination-controls">
                <div className="pagination-summary">{t('pagination.summary',{total:filteredCustomers.length,start:paginatedCustomers.length > 0 ? (currentPage-1)*itemsPerPage+1:0,end:Math.min(currentPage*itemsPerPage,filteredCustomers.length)})}</div>
                <div className="pagination-nav"><button onClick={()=>setCurrentPage(1)} disabled={currentPage===1}>« {t('pagination.first')}</button><button onClick={()=>setCurrentPage(p=>Math.max(1,p-1))} disabled={currentPage===1}>‹ {t('pagination.prev')}</button><button onClick={()=>setCurrentPage(p=>Math.min(totalPages,p+1))} disabled={currentPage===totalPages}>{t('pagination.next')} ›</button><button onClick={()=>setCurrentPage(totalPages)} disabled={currentPage===totalPages}>{t('pagination.last')} »</button></div>
            </div>
        </div>
      </>
    );

    const renderView = () => {
        if (viewMode === 'menu') return selectedCustomer && <ServiceMenu customer={selectedCustomer} onBack={handleBackToList} onAttemptCheckout={handleAttemptCheckout} systemSettings={systemSettings} />;
        if (viewMode === 'receipt') return receiptData && <ReceiptView t={t} formatCurrency={formatCurrency} formatPoints={formatPoints} receipt={receiptData} onNewTransaction={handleNewTransaction} systemSettings={systemSettings} />;
        return <CustomerListView />;
    };

    return (<>
        {renderView()}
        {isConfirmModalOpen && transactionData && (<Modal isOpen={isConfirmModalOpen} onClose={() => setConfirmModalOpen(false)} title={t('pos.confirmation.title')}>
            <div className="confirm-payment"><p>{t('pos.confirmation.body', {name: transactionData.customer.name})}</p><p className="total-amount">{formatCurrency(transactionData.summary.total)}</p><p>{t('pos.confirmation.paymentMethod')}: <strong>{transactionData.paymentMethod}</strong>.</p>
                <div className="modal-footer"><button className="action-button secondary" onClick={() => setConfirmModalOpen(false)}>{t('common.cancel')}</button><button className="action-button primary" onClick={handleConfirmPayment}>{t('common.confirm')}</button></div>
            </div>
        </Modal>)}
        {actionModal.isOpen && (<Modal isOpen={actionModal.isOpen} onClose={handleCloseActionModal} title={t(`pos.actionModal.title_${actionModal.type}`, {name: actionModal.data?.name})}>
            {actionModal.type === 'topUp' && <div className="action-modal-content"><p>{t('pos.actionModal.topUpBody')}</p>
                <div className="modal-list">{packagesData.map(p => <div key={p.id} className="modal-list-item"><input type="radio" id={`pkg-${p.id}`} name="package" value={p.id} checked={selectedPackageId === p.id} onChange={() => setSelectedPackageId(p.id)} /><label htmlFor={`pkg-${p.id}`}><span className="name">{p.name} - {formatCurrency(p.price)}</span><span className="details">{t('pos.actionModal.chargeAmount')}: {formatCurrency(p.value)} ({p.description})</span></label></div>)}</div>
                <div className="modal-footer"><button className="action-button secondary" onClick={handleCloseActionModal}>{t('common.cancel')}</button><button className="action-button primary" onClick={handleConfirmTopUp}>{t('pos.actionModal.confirmTopUp')}</button></div>
            </div>}
            {actionModal.type === 'giveVoucher' && <div className="action-modal-content"><p>{t('pos.actionModal.giveVoucherBody')}</p>
                <div className="modal-list">{vouchersData.map(v => <div key={v.id} className="modal-list-item"><input type="radio" id={`v-${v.id}`} name="voucher" value={v.id} checked={selectedVoucherId === v.id} onChange={() => setSelectedVoucherId(v.id)} /><label htmlFor={`v-${v.id}`}><span className="name">{v.name}</span><span className="details">{v.description}</span></label></div>)}</div>
                <div className="modal-footer"><button className="action-button secondary" onClick={handleCloseActionModal}>{t('common.cancel')}</button><button className="action-button primary" onClick={handleConfirmGiveVoucher}>{t('pos.actionModal.confirmGiveVoucher')}</button></div>
            </div>}
        </Modal>)}
    </>);
};