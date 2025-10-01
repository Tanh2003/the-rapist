import { useState } from 'react';

export const LoginForm = ({ onLoginSuccess }) => {
  const [passwordVisible, setPasswordVisible] = useState(false);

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
        <h2 className="form-title">管理者ログイン</h2>
        <p className="form-subtitle">認証情報を入力してください。</p>
      </div>
      
      <form className="login-form" onSubmit={handleLogin}>
        <div className="input-group">
          <label htmlFor="username">ユーザー名</label>
          <div className="input-wrapper">
            <span className="material-symbols-outlined icon">person</span>
            <input 
              type="text" 
              id="username" 
              className="input-field" 
              placeholder="管理者ユーザー名を入力"
              aria-label="管理者ユーザー名"
              required
              defaultValue="admin"
            />
          </div>
        </div>
        
        <div className="input-group">
          <label htmlFor="password">パスワード</label>
          <div className="input-wrapper">
             <span className="material-symbols-outlined icon">lock</span>
            <input 
              type={passwordVisible ? 'text' : 'password'} 
              id="password" 
              className="input-field" 
              placeholder="パスワードを入力" 
              aria-label="パスワード"
              required
              defaultValue="password"
            />
            <button 
              type="button" 
              className="password-toggle" 
              onClick={togglePasswordVisibility}
              aria-label={passwordVisible ? "パスワードを非表示" : "パスワードを表示"}
            >
              <span className="material-symbols-outlined">
                {passwordVisible ? 'visibility_off' : 'visibility'}
              </span>
            </button>
          </div>
        </div>

        <button type="submit" className="login-button">ログイン</button>
      </form>

      <div className="form-footer">
        マッサージは体の健康だけでなく、心のリラックスにも役立ちます
      </div>
    </div>
  );
};
