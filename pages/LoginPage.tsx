import { Logo } from '../components/Logo';
import { LoginForm } from '../components/LoginForm';

export const LoginPage = ({ onLoginSuccess }) => (
  <main className="login-page">
    <Logo />
    <LoginForm onLoginSuccess={onLoginSuccess} />
    <footer className="page-footer">
      <p>私たちの施術で関わるすべての人々を幸せに</p>
      <p>&copy; 2025 セラピスト管理システム. All rights reserved.</p>
    </footer>
  </main>
);
