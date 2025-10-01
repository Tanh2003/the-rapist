import { useState, useEffect } from 'react';

export const PackageForm = ({ pkg, onSave, onCancel }) => {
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

    return (
        <form onSubmit={handleSubmit} className="employee-form">
            <div className="input-group">
                <label htmlFor="name">Tên gói</label>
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
                <label htmlFor="price">Giá tiền (VND)</label>
                <input
                    type="number"
                    id="price"
                    name="price"
                    className="input-field"
                    value={formData.price}
                    onChange={handleChange}
                    min="0"
                    step="10000"
                    required
                />
            </div>
             <div className="input-group">
                <label htmlFor="value">Giá trị thực nhận (VND)</label>
                <input
                    type="number"
                    id="value"
                    name="value"
                    className="input-field"
                    value={formData.value}
                    onChange={handleChange}
                    min="0"
                    step="10000"
                    required
                />
            </div>
            <div className="input-group">
                <label htmlFor="description">Mô tả (Khuyến mãi)</label>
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
                <label htmlFor="status">Trạng thái</label>
                <select id="status" name="status" value={formData.status} onChange={handleChange}>
                    <option value="active">Hoạt động</option>
                    <option value="inactive">Không hoạt động</option>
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
