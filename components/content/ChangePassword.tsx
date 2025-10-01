import { useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';

export const ChangePassword = () => {
    const { t } = useLanguage();
    const [currentPasswordVisible, setCurrentPasswordVisible] = useState(false);
    const [newPasswordVisible, setNewPasswordVisible] = useState(false);
    const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(t('changePassword.alert'));
    }

    return (
        <>
            <div className="page-header">
                <h2>{t('changePassword.title')}</h2>
            </div>
            <div className="content-card">
                <form className="change-password-form" onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label htmlFor="current-password">{t('changePassword.currentPassword')}</label>
                        <div className="input-wrapper">
                            <span className="material-symbols-outlined icon">lock</span>
                            <input 
                                type={currentPasswordVisible ? 'text' : 'password'} 
                                id="current-password" 
                                className="input-field" 
                                placeholder={t('changePassword.currentPasswordPlaceholder')} 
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
                        <label htmlFor="new-password">{t('changePassword.newPassword')}</label>
                        <div className="input-wrapper">
                            <span className="material-symbols-outlined icon">lock</span>
                            <input 
                                type={newPasswordVisible ? 'text' : 'password'} 
                                id="new-password" 
                                className="input-field" 
                                placeholder={t('changePassword.newPasswordPlaceholder')} 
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
                        <label htmlFor="confirm-password">{t('changePassword.confirmNewPassword')}</label>
                        <div className="input-wrapper">
                            <span className="material-symbols-outlined icon">lock</span>
                            <input 
                                type={confirmPasswordVisible ? 'text' : 'password'} 
                                id="confirm-password" 
                                className="input-field" 
                                placeholder={t('changePassword.confirmNewPasswordPlaceholder')} 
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
                    
                    <button type="submit" className="login-button">{t('changePassword.updateButton')}</button>
                </form>
            </div>
        </>
    );
};