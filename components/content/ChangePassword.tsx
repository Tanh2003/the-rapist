import { useState } from 'react';

export const ChangePassword = () => {
    const [currentPasswordVisible, setCurrentPasswordVisible] = useState(false);
    const [newPasswordVisible, setNewPasswordVisible] = useState(false);
    const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle password change logic here
        alert('Đã gửi yêu cầu đổi mật khẩu!');
    }

    return (
        <>
            <div className="page-header">
                <h2>Đổi mật khẩu</h2>
            </div>
            <div className="content-card">
                <form className="change-password-form" onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label htmlFor="current-password">Mật khẩu hiện tại</label>
                        <div className="input-wrapper">
                            <span className="material-symbols-outlined icon">lock</span>
                            <input 
                                type={currentPasswordVisible ? 'text' : 'password'} 
                                id="current-password" 
                                className="input-field" 
                                placeholder="Nhập mật khẩu hiện tại" 
                                required
                            />
                            <button 
                                type="button" 
                                className="password-toggle" 
                                onClick={() => setCurrentPasswordVisible(!currentPasswordVisible)}
                            >
                                <span className="material-symbols-outlined">
                                    {currentPasswordVisible ? 'visibility_off' : 'visibility'}
                                </span>
                            </button>
                        </div>
                    </div>

                    <div className="input-group">
                        <label htmlFor="new-password">Mật khẩu mới</label>
                        <div className="input-wrapper">
                            <span className="material-symbols-outlined icon">lock</span>
                            <input 
                                type={newPasswordVisible ? 'text' : 'password'} 
                                id="new-password" 
                                className="input-field" 
                                placeholder="Nhập mật khẩu mới" 
                                required
                            />
                             <button 
                                type="button" 
                                className="password-toggle" 
                                onClick={() => setNewPasswordVisible(!newPasswordVisible)}
                            >
                                <span className="material-symbols-outlined">
                                    {newPasswordVisible ? 'visibility_off' : 'visibility'}
                                </span>
                            </button>
                        </div>
                    </div>
                    
                    <div className="input-group">
                        <label htmlFor="confirm-password">Xác nhận mật khẩu mới</label>
                        <div className="input-wrapper">
                            <span className="material-symbols-outlined icon">lock</span>
                            <input 
                                type={confirmPasswordVisible ? 'text' : 'password'} 
                                id="confirm-password" 
                                className="input-field" 
                                placeholder="Nhập lại mật khẩu mới" 
                                required
                            />
                             <button 
                                type="button" 
                                className="password-toggle" 
                                onClick={() => setConfirmPasswordVisible(!confirmPasswordVisible)}
                            >
                                <span className="material-symbols-outlined">
                                    {confirmPasswordVisible ? 'visibility_off' : 'visibility'}
                                </span>
                            </button>
                        </div>
                    </div>
                    
                    <button type="submit" className="login-button">Cập nhật mật khẩu</button>
                </form>
            </div>
        </>
    );
};