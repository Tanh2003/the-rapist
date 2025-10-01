import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export const LoginForm = ({ onLoginSuccess }) => {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const { t } = useLanguage();

  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };
  
  const handleLogin = (e) => {
    e.preventDefault();
    onLoginSuccess();
  };

  return (
    <div className="login-form-container">
      <div className="login-form-header">
        <h2 className="form-title">{t('login.formTitle')}</h2>
        <p className="form-subtitle">{t('login.formSubtitle')}</p>
      </div>
      
      <form className="login-form" onSubmit={handleLogin}>
        <div className="input-group">
          <label htmlFor="username">{t('login.usernameLabel')}</label>
          <div className="input-wrapper">
            <span className="material-symbols-outlined icon">person</span>
            <input 
              type="text" 
              id="username" 
              className="input-field" 
              placeholder={t('login.usernamePlaceholder')}
              aria-label={t('login.usernameLabel')}
              required
              defaultValue="admin"
            />
          </div>
        </div>
        
        <div className="input-group">
          <label htmlFor="password">{t('login.passwordLabel')}</label>
          <div className="input-wrapper">
             <span className="material-symbols-outlined icon">lock</span>
            <input 
              type={passwordVisible ? 'text' : 'password'} 
              id="password" 
              className="input-field" 
              placeholder={t('login.passwordPlaceholder')}
              aria-label={t('login.passwordLabel')}
              required
              defaultValue="password"
            />
            <button 
              type="button" 
              className="password-toggle" 
              onClick={togglePasswordVisibility}
              aria-label={passwordVisible ? t('login.hidePassword') : t('login.showPassword')}
            >
              <span className="material-symbols-outlined">
                {passwordVisible ? 'visibility_off' : 'visibility'}
              </span>
            </button>
          </div>
        </div>

        <button type="submit" className="login-button">{t('login.loginButton')}</button>
      </form>

      <div className="form-footer">
        {t('login.formFooter')}
      </div>
    </div>
  );
};