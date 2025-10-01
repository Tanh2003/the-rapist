import { Logo } from '../components/Logo';
import { LoginForm } from '../components/LoginForm';
import { useLanguage } from '../contexts/LanguageContext';

export const LoginPage = ({ onLoginSuccess }) => {
    const { t } = useLanguage();
    return (
        <main className="login-page">
            <Logo />
            <LoginForm onLoginSuccess={onLoginSuccess} />
            <footer className="page-footer">
                <p>{t('login.footerSlogan')}</p>
                <p>&copy; {t('login.footerCopyright')}</p>
            </footer>
        </main>
    );
};