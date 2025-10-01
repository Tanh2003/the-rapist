import { useLanguage } from '../../contexts/LanguageContext';

export const Account = () => {
    const { t } = useLanguage();

    const accountDetails = [
        { label: t('account.staffCode'), value: 'NV001' },
        { label: t('account.name'), value: '田中 太郎' },
        { label: t('account.role'), value: t('roles.admin') },
        { label: t('account.email'), value: 'tanaka.taro@example.com' },
        { label: t('account.phone'), value: '090-1234-5678' },
        { label: t('account.joinDate'), value: '2023/08/15' },
    ];

    return (
        <>
            <div className="page-header">
                <h2>{t('account.title')}</h2>
            </div>
            <div className="content-card account-info-card">
                <div className="info-grid">
                    {accountDetails.map(item => (
                        <div className="info-item" key={item.label}>
                            <div className="info-label">{item.label}</div>
                            <div className="info-value">{item.value}</div>
                        </div>
                    ))}
                </div>
                 <div className="card-footer">
                    <button className="edit-button">{t('account.editButton')}</button>
                </div>
            </div>
        </>
    );
};