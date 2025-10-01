import { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export const PackageForm = ({ pkg, onSave, onCancel }) => {
    const { t, language } = useLanguage();
    const [formData, setFormData] = useState({
        name: '',
        price: 0,
        value: 0,
        description: '',
        status: 'active',
    });

    useEffect(() => {
        if (pkg) {
            setFormData({
                name: pkg.name || '',
                price: pkg.price || 0,
                value: pkg.value || 0,
                description: pkg.description || '',
                status: pkg.status || 'active',
            });
        }
    }, [pkg]);

    const handleChange = (e) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({ 
            ...prev, 
            [name]: type === 'number' ? parseInt(value, 10) || 0 : value 
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave({ ...pkg, ...formData });
    };
    
    const statusOptions = [
        { key: 'active', label: t('status.active') },
        { key: 'inactive', label: t('status.inactive') }
    ];

    return (
        <form onSubmit={handleSubmit} className="employee-form">
            <div className="input-group">
                <label htmlFor="name">{t('packageForm.name')}</label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    className="input-field"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />
            </div>
             <div className="input-group">
                <label htmlFor="price">{t('packageForm.price', { currency: language === 'jp' ? '円' : '₫' })}</label>
                <input
                    type="number"
                    id="price"
                    name="price"
                    className="input-field"
                    value={formData.price}
                    onChange={handleChange}
                    min="0"
                    step={language === 'jp' ? 100 : 10000}
                    required
                />
            </div>
             <div className="input-group">
                <label htmlFor="value">{t('packageForm.value', { currency: language === 'jp' ? '円' : '₫' })}</label>
                <input
                    type="number"
                    id="value"
                    name="value"
                    className="input-field"
                    value={formData.value}
                    onChange={handleChange}
                    min="0"
                    step={language === 'jp' ? 100 : 10000}
                    required
                />
            </div>
            <div className="input-group">
                <label htmlFor="description">{t('packageForm.description')}</label>
                <input
                    type="text"
                    id="description"
                    name="description"
                    className="input-field"
                    value={formData.description}
                    onChange={handleChange}
                />
            </div>
            <div className="input-group">
                <label htmlFor="status">{t('packageForm.status')}</label>
                <select id="status" name="status" value={formData.status} onChange={handleChange}>
                    {statusOptions.map(option => <option key={option.key} value={option.key}>{option.label}</option>)}
                </select>
            </div>
            <div className="modal-footer">
                <button type="button" className="action-button secondary" onClick={onCancel}>
                    {t('common.cancel')}
                </button>
                <button type="submit" className="action-button primary">
                    {t('common.save')}
                </button>
            </div>
        </form>
    );
};