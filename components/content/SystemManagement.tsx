import { useState, useEffect } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';

export const SystemManagement = () => {
    const { t } = useLanguage();

    const getInitialSettings = () => ({
        companyName: t('system.defaults.companyName'),
        address: t('system.defaults.address'),
        phone: t('system.defaults.phone'),
        email: t('system.defaults.email'),
        website: t('system.defaults.website'),
        taxRate: 10,
        invoiceFooterNote: t('system.defaults.invoiceFooterNote'),
        pointsEarnRate: 100,
        pointsRedeemRate: 1,
    });
    
    const [settings, setSettings] = useState(getInitialSettings);
    const [isEditing, setIsEditing] = useState(false);
    const [tempSettings, setTempSettings] = useState(getInitialSettings);

    useEffect(() => {
        const newSettings = getInitialSettings();
        setSettings(newSettings);
        if (!isEditing) {
            setTempSettings(newSettings);
        }
    }, [t]);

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
        alert(t('system.alertSaved'));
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
                <h2>{t('system.title')}</h2>
            </div>
            <div className="page-container system-management-container">
                <div className="settings-section">
                    <h3 className="settings-section-header">{t('system.storeInfo')}</h3>
                    <div className="settings-grid">
                        <div className="input-group">
                            <label htmlFor="companyName">{t('system.storeName')}</label>
                            <input type="text" id="companyName" name="companyName" className="input-field" value={data.companyName} onChange={handleChange} disabled={!isEditing} />
                        </div>
                        <div className="input-group">
                            <label htmlFor="address">{t('system.address')}</label>
                            <input type="text" id="address" name="address" className="input-field" value={data.address} onChange={handleChange} disabled={!isEditing} />
                        </div>
                        <div className="input-group">
                            <label htmlFor="phone">{t('system.phone')}</label>
                            <input type="tel" id="phone" name="phone" className="input-field" value={data.phone} onChange={handleChange} disabled={!isEditing} />
                        </div>
                        <div className="input-group">
                            <label htmlFor="email">{t('system.email')}</label>
                            <input type="email" id="email" name="email" className="input-field" value={data.email} onChange={handleChange} disabled={!isEditing} />
                        </div>
                         <div className="input-group">
                            <label htmlFor="website">{t('system.website')}</label>
                            <input type="text" id="website" name="website" className="input-field" value={data.website} onChange={handleChange} disabled={!isEditing} />
                        </div>
                    </div>
                </div>

                <div className="settings-section">
                    <h3 className="settings-section-header">{t('system.invoiceSettings')}</h3>
                    <div className="settings-grid">
                        <div className="input-group">
                            <label htmlFor="taxRate">{t('system.taxRate')}</label>
                            <input type="number" id="taxRate" name="taxRate" className="input-field" value={data.taxRate} onChange={handleChange} disabled={!isEditing} />
                        </div>
                        <div className="input-group">
                            <label htmlFor="invoiceFooterNote">{t('system.invoiceFooter')}</label>
                            <input type="text" id="invoiceFooterNote" name="invoiceFooterNote" className="input-field" value={data.invoiceFooterNote} onChange={handleChange} disabled={!isEditing} />
                        </div>
                    </div>
                </div>
                
                 <div className="settings-section">
                    <h3 className="settings-section-header">{t('system.pointsSettings')}</h3>
                    <div className="settings-grid">
                        <div className="input-group">
                            <label htmlFor="pointsEarnRate">{t('system.pointsEarnRate')}</label>
                            <input type="number" id="pointsEarnRate" name="pointsEarnRate" className="input-field" value={data.pointsEarnRate} onChange={handleChange} disabled={!isEditing} />
                             <small style={{color: 'var(--text-secondary)', marginTop: '4px'}}>{t('system.pointsEarnDesc')}</small>
                        </div>
                        <div className="input-group">
                            <label htmlFor="pointsRedeemRate">{t('system.pointsRedeemRate')}</label>
                            <input type="number" id="pointsRedeemRate" name="pointsRedeemRate" className="input-field" value={data.pointsRedeemRate} onChange={handleChange} disabled={!isEditing} />
                            <small style={{color: 'var(--text-secondary)', marginTop: '4px'}}>{t('system.pointsRedeemDesc')}</small>
                        </div>
                    </div>
                </div>


                <div className="toolbar" style={{ justifyContent: 'flex-end', marginTop: '2rem', marginBottom: 0 }}>
                    {isEditing ? (
                        <div className="toolbar-right">
                            <button className="action-button secondary" onClick={handleCancel}>{t('common.cancel')}</button>
                            <button className="action-button primary" onClick={handleSave}>{t('common.saveChanges')}</button>
                        </div>
                    ) : (
                        <div className="toolbar-right">
                            <button className="action-button primary" onClick={handleEdit}>{t('common.edit')}</button>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};