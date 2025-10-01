import { useState, useEffect } from 'react';

export const CustomerForm = ({ customer, onSave, onCancel }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        status: 'Thường',
        points: 0,
    });

    useEffect(() => {
        if (customer) {
            setFormData({
                name: customer.name || '',
                email: customer.email || '',
                phone: customer.phone || '',
                status: customer.status || 'Thường',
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

    return (
        <form onSubmit={handleSubmit} className="employee-form">
            <div className="input-group">
                <label htmlFor="name">Họ và tên</label>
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
                <label htmlFor="email">Email</label>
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
                <label htmlFor="phone">Số điện thoại</label>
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
                <label htmlFor="points">Điểm tích lũy</label>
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
                <label htmlFor="status">Trạng thái</label>
                <select id="status" name="status" value={formData.status} onChange={handleChange}>
                    <option value="VIP">VIP</option>
                    <option value="Thường">Thường</option>
                    <option value="Mới">Mới</option>
                </select>
            </div>
            <div className="modal-footer">
                <button type="button" className="action-button secondary" onClick={onCancel}>
                    Hủy
                </button>
                <button type="submit" className="action-button primary">
                    Lưu
                </button>
            </div>
        </form>
    );
};