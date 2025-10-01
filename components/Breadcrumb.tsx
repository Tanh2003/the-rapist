import { useLanguage } from '../contexts/LanguageContext';

export const Breadcrumb = ({ activeView, onNavigate }) => {
    const { t } = useLanguage();

    const activeItemLabel = t(`sidebar.${activeView}`, {
        // Fallback for views not in sidebar (account, changePassword)
        defaultValue: t(`userProfile.${activeView}`, {
            defaultValue: activeView
        })
    });

    const handleHomeClick = (e) => {
        e.preventDefault();
        onNavigate('dashboard');
    }

    return (
        <nav className="breadcrumb" aria-label="breadcrumb">
            <span className="breadcrumb-item">
                <button onClick={handleHomeClick}>{t('breadcrumb.home')}</button>
            </span>
            {activeView !== 'dashboard' && activeItemLabel && (
                <>
                    <span className="breadcrumb-separator">/</span>
                    <span className="breadcrumb-item active" aria-current="page">
                        {activeItemLabel}
                    </span>
                </>
            )}
        </nav>
    );
};