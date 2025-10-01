import { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export const EmployeeForm = ({ employee, onSave, onCancel }) => {
    const { t } = useLanguage();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        roleKey: 'therapist',
        status: 'active',
    });

    useEffect(() => {
        if (employee) {
            setFormData({
                name: employee.name || '',
                email: employee.email || '',
                phone: employee.phone || '',
                roleKey: employee.roleKey || 'therapist',
                status: employee.status || 'active',
            });
        }
    }, [employee]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave({ ...employee, ...formData });
    };

    const roleOptions = [
        { key: 'admin', label: t('roles.admin') },
        { key: 'therapist', label: t('roles.therapist') },
        { key: 'receptionist', label: t('roles.receptionist') }
    ];

    const statusOptions = [
        { key: 'active', label: t('status.active') },
        { key: 'inactive', label: t('status.inactive') }
    ];

    return (
        <form onSubmit={handleSubmit} className="employee-form">
            <div className="input-group">
                <label htmlFor="name">{t('employeeForm.name')}</label>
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
                <label htmlFor="email">{t('employeeForm.email')}</label>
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
                <label htmlFor="phone">{t('employeeForm.phone')}</label>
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
                <label htmlFor="roleKey">{t('employeeForm.role')}</label>
                <select id="roleKey" name="roleKey" value={formData.roleKey} onChange={handleChange}>
                    {roleOptions.map(option => <option key={option.key} value={option.key}>{option.label}</option>)}
                </select>
            </div>
            <div className="input-group">
                <label htmlFor="status">{t('employeeForm.status')}</label>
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