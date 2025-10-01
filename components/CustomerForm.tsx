import { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export const CustomerForm = ({ customer, onSave, onCancel }) => {
    const { t } = useLanguage();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        statusKey: 'regular',
        points: 0,
    });

    useEffect(() => {
        if (customer) {
            setFormData({
                name: customer.name || '',
                email: customer.email || '',
                phone: customer.phone || '',
                statusKey: customer.statusKey || 'regular',
                points: customer.points || 0,
            });
        }
    }, [customer]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave({ ...customer, ...formData });
    };

    const statusOptions = [
        { key: 'vip', label: t('status.vip') },
        { key: 'regular', label: t('status.regular') },
        { key: 'new', label: t('status.new') }
    ];

    return (
        <form onSubmit={handleSubmit} className="employee-form">
            <div className="input-group">
                <label htmlFor="name">{t('customerForm.name')}</label>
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
                <label htmlFor="email">{t('customerForm.email')}</label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    className="input-field"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />
            </div>
            <div className="input-group">
                <label htmlFor="phone">{t('customerForm.phone')}</label>
                <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="input-field"
                    value={formData.phone}
                    onChange={handleChange}
                />
            </div>
             <div className="input-group">
                <label htmlFor="points">{t('customerForm.points')}</label>
                <input
                    type="number"
                    id="points"
                    name="points"
                    className="input-field"
                    value={formData.points}
                    onChange={handleChange}
                />
            </div>
            <div className="input-group">
                <label htmlFor="statusKey">{t('customerForm.status')}</label>
                <select id="statusKey" name="statusKey" value={formData.statusKey} onChange={handleChange}>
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