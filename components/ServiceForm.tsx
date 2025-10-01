import { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export const ServiceForm = ({ service, onSave, onCancel }) => {
    const { t, language } = useLanguage();
    const [formData, setFormData] = useState({
        name: '',
        categoryKey: 'body',
        duration: 60,
        price: 0,
        status: 'active',
        description: '',
    });

    const categoryOptions = [
        { key: 'body', label: t('services.categories.body') },
        { key: 'therapy', label: t('services.categories.therapy') },
        { key: 'facial', label: t('services.categories.facial') },
        { key: 'package', label: t('services.categories.package') }
    ];

    useEffect(() => {
        if (service) {
            setFormData({
                name: service.name || '',
                categoryKey: service.categoryKey || 'body',
                duration: service.duration || 60,
                price: service.price || 0,
                status: service.status || 'active',
                description: service.description || '',
            });
        }
    }, [service]);

    const handleChange = (e) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({ 
            ...prev, 
            [name]: type === 'number' ? parseInt(value, 10) : value 
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave({ ...service, ...formData });
    };

    const statusOptions = [
        { key: 'active', label: t('status.active') },
        { key: 'inactive', label: t('status.inactive') }
    ];

    return (
        <form onSubmit={handleSubmit} className="employee-form">
            <div className="input-group">
                <label htmlFor="name">{t('serviceForm.name')}</label>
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
                <label htmlFor="categoryKey">{t('serviceForm.category')}</label>
                <select id="categoryKey" name="categoryKey" value={formData.categoryKey} onChange={handleChange}>
                    {categoryOptions.map(cat => <option key={cat.key} value={cat.key}>{cat.label}</option>)}
                </select>
            </div>
            <div className="input-group">
                <label htmlFor="duration">{t('serviceForm.duration')}</label>
                <input
                    type="number"
                    id="duration"
                    name="duration"
                    className="input-field"
                    value={formData.duration}
                    onChange={handleChange}
                    min="0"
                    step="5"
                />
            </div>
             <div className="input-group">
                <label htmlFor="price">{t('serviceForm.price', { currency: language === 'jp' ? '円' : '₫' })}</label>
                <input
                    type="number"
                    id="price"
                    name="price"
                    className="input-field"
                    value={formData.price}
                    onChange={handleChange}
                    min="0"
                    step={language === 'jp' ? 100 : 10000}
                />
            </div>
            <div className="input-group">
                <label htmlFor="status">{t('serviceForm.status')}</label>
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