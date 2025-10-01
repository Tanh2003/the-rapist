import { useState, useEffect } from 'react';

export const ServiceForm = ({ service, onSave, onCancel }) => {
    const [formData, setFormData] = useState({
        name: '',
        category: 'Massage Body',
        duration: 60,
        price: 0,
        status: 'active',
        description: '',
    });

    const categories = ['Massage Body', 'Trị liệu chuyên sâu', 'Chăm sóc da', 'Gói dịch vụ'];

    useEffect(() => {
        if (service) {
            setFormData({
                name: service.name || '',
                category: service.category || 'Massage Body',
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

    return (
        <form onSubmit={handleSubmit} className="employee-form">
            <div className="input-group">
                <label htmlFor="name">Tên dịch vụ</label>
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
                <label htmlFor="category">Loại dịch vụ</label>
                <select id="category" name="category" value={formData.category} onChange={handleChange}>
                    {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
            </div>
            <div className="input-group">
                <label htmlFor="duration">Thời gian (phút)</label>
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
                <label htmlFor="price">Giá tiền (VND)</label>
                <input
                    type="number"
                    id="price"
                    name="price"
                    className="input-field"
                    value={formData.price}
                    onChange={handleChange}
                    min="0"
                    step="1000"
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
