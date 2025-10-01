import { createContext, useState, useContext } from 'react';
import { translations } from '../lib/translations';
import i18next from 'i18next';

i18next.init({
    interpolation: { escapeValue: false },  
    lng: 'jp',
    resources: {
        jp: { translation: translations.jp },
        vi: { translation: translations.vi },
    },
});

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState('jp');

    const changeLanguage = (lang) => {
        setLanguage(lang);
        i18next.changeLanguage(lang);
    };

    const t = (key, options) => i18next.t(key, options);

    const formatCurrency = (value) => {
        const numberValue = Number(value) || 0;
        const currency = language === 'jp' ? 'JPY' : 'VND';
        const locale = language === 'jp' ? 'ja-JP' : 'vi-VN';
        
        // Invert the exchange rate for calculation
        const JPY_TO_VND_RATE = 160;
        const valueInTargetCurrency = language === 'vi' 
            ? numberValue * JPY_TO_VND_RATE 
            : numberValue;

        return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(valueInTargetCurrency);
    };

    const formatPoints = (value, includeUnit = true) => {
        const numberValue = Number(value) || 0;
        const formatted = numberValue.toLocaleString(language === 'jp' ? 'ja-JP' : 'vi-VN');
        // Fix: Pass undefined as the second argument to t() to fix "Expected 2 arguments, but got 1" error.
        return includeUnit ? `${formatted} ${t('common.pointsUnit', undefined)}` : formatted;
    };
    

    return (
        <LanguageContext.Provider value={{ language, changeLanguage, t, formatCurrency, formatPoints }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);