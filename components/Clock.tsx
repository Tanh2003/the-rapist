import { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export const Clock = () => {
    const [time, setTime] = useState(new Date());
    const { language } = useLanguage();

    useEffect(() => {
        const timerId = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timerId);
    }, []);
    
    const locale = language === 'jp' ? 'ja-JP' : 'vi-VN';
    const dateOptions: Intl.DateTimeFormatOptions = {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
    };

    const formattedTime = time.toLocaleTimeString('en-GB');
    const formattedDate = time.toLocaleDateString(locale, dateOptions);

    return (
        <div className="clock-container">
            <span className="time">{formattedTime}</span>
            <span className="date">{formattedDate}</span>
        </div>
    );
};