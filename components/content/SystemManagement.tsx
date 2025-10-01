import { useState } from 'react';

const initialSettings = {
    companyName: 'THERAPIST',
    address: '123 Đường ABC, Phường X, Quận Y, TP. HCM',
    phone: '0123 456 789',
    email: 'contact@therapist.com',
    website: 'www.therapist.com',
    taxRate: 10,
    invoiceFooterNote: 'Cảm ơn quý khách đã sử dụng dịch vụ. Hẹn gặp lại!',
    pointsEarnRate: 1000,
    pointsRedeemRate: 100,
};

export const SystemManagement = () => {
    const [settings, setSettings] = useState(initialSettings);
    const [isEditing, setIsEditing] = useState(false);
    const [tempSettings, setTempSettings] = useState(initialSettings);

    const handleEdit = () => {
        setTempSettings(settings);
        setIsEditing(true);
    };

    const handleCancel = () => {
        setIsEditing(false);
    };

    const handleSave = () => {
        setSettings(tempSettings);
        setIsEditing(false);
        // Here you would typically call an API to save the settings
        alert('Cài đặt đã được lưu thành công!');
    };

    const handleChange = (e) => {
        const { name, value, type } = e.target;
        setTempSettings(prev => ({
            ...prev,
            [name]: type === 'number' ? parseFloat(value) || 0 : value
        }));
    };

    const data = isEditing ? tempSettings : settings;

    return (
        <>
            <div className="page-header">
                <h2>Quản lý hệ thống</h2>
            </div>
            <div className="page-container system-management-container">
                <div className="settings-section">
                    <h3 className="settings-section-header">Thông tin cửa hàng</h3>
                    <div className="settings-grid">
                        <div className="input-group">
                            <label htmlFor="companyName">Tên cửa hàng</label>
                            <input type="text" id="companyName" name="companyName" className="input-field" value={data.companyName} onChange={handleChange} disabled={!isEditing} />
                        </div>
                        <div className="input-group">
                            <label htmlFor="address">Địa chỉ</label>
                            <input type="text" id="address" name="address" className="input-field" value={data.address} onChange={handleChange} disabled={!isEditing} />
                        </div>
                        <div className="input-group">
                            <label htmlFor="phone">Số điện thoại</label>
                            <input type="tel" id="phone" name="phone" className="input-field" value={data.phone} onChange={handleChange} disabled={!isEditing} />
                        </div>
                        <div className="input-group">
                            <label htmlFor="email">Email</label>
                            <input type="email" id="email" name="email" className="input-field" value={data.email} onChange={handleChange} disabled={!isEditing} />
                        </div>
                         <div className="input-group">
                            <label htmlFor="website">Website</label>
                            <input type="text" id="website" name="website" className="input-field" value={data.website} onChange={handleChange} disabled={!isEditing} />
                        </div>
                    </div>
                </div>

                <div className="settings-section">
                    <h3 className="settings-section-header">Cài đặt Hóa đơn & Thuế</h3>
                    <div className="settings-grid">
                        <div className="input-group">
                            <label htmlFor="taxRate">Thuế suất VAT (%)</label>
                            <input type="number" id="taxRate" name="taxRate" className="input-field" value={data.taxRate} onChange={handleChange} disabled={!isEditing} />
                        </div>
                        <div className="input-group">
                            <label htmlFor="invoiceFooterNote">Ghi chú cuối hóa đơn</label>
                            <input type="text" id="invoiceFooterNote" name="invoiceFooterNote" className="input-field" value={data.invoiceFooterNote} onChange={handleChange} disabled={!isEditing} />
                        </div>
                    </div>
                </div>
                
                 <div className="settings-section">
                    <h3 className="settings-section-header">Cài đặt Điểm thưởng</h3>
                    <div className="settings-grid">
                        <div className="input-group">
                            <label htmlFor="pointsEarnRate">Tỷ lệ tích điểm (VND / 1 điểm)</label>
                            <input type="number" id="pointsEarnRate" name="pointsEarnRate" className="input-field" value={data.pointsEarnRate} onChange={handleChange} disabled={!isEditing} />
                             <small style={{color: 'var(--text-secondary)', marginTop: '4px'}}>VD: 1000đ chi tiêu = 1 điểm.</small>
                        </div>
                        <div className="input-group">
                            <label htmlFor="pointsRedeemRate">Tỷ lệ quy đổi điểm (VND / 1 điểm)</label>
                            <input type="number" id="pointsRedeemRate" name="pointsRedeemRate" className="input-field" value={data.pointsRedeemRate} onChange={handleChange} disabled={!isEditing} />
                            <small style={{color: 'var(--text-secondary)', marginTop: '4px'}}>VD: 1 điểm = 100đ khi thanh toán.</small>
                        </div>
                    </div>
                </div>


                <div className="toolbar" style={{ justifyContent: 'flex-end', marginTop: '2rem', marginBottom: 0 }}>
                    {isEditing ? (
                        <div className="toolbar-right">
                            <button className="action-button secondary" onClick={handleCancel}>Hủy</button>
                            <button className="action-button primary" onClick={handleSave}>Lưu thay đổi</button>
                        </div>
                    ) : (
                        <div className="toolbar-right">
                            <button className="action-button primary" onClick={handleEdit}>Chỉnh sửa</button>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};