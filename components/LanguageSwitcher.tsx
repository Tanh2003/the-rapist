import { useLanguage } from '../contexts/LanguageContext';

export const LanguageSwitcher = () => {
    const { language, changeLanguage } = useLanguage();

    return (
        <div className="language-switcher">
            <button 
                onClick={() => changeLanguage('jp')}
                className={language === 'jp' ? 'active' : ''}
            >
                日本語
            </button>
            <button 
                onClick={() => changeLanguage('vi')}
                className={language === 'vi' ? 'active' : ''}
            >
                Tiếng Việt
            </button>
        </div>
    );
};