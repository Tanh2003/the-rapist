import { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import { useLanguage } from '../../contexts/LanguageContext';

export const RevenueChart = () => {
    const chartRef = useRef(null);
    const chartInstanceRef = useRef(null);
    const { t, language } = useLanguage();

    const data = {
        jp: {
            labels: ['1月', '2月', '3月', '4月', '5月', '6月'],
            data: [850, 920, 1100, 1050, 1280, 1250]
        },
        vi: {
            labels: ['Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6'],
            data: [136, 147, 176, 168, 205, 200]
        }
    };

    const currentData = data[language];
    const unit = language === 'jp' ? t('reports.yenUnit') : t('reports.vndUnit');

    useEffect(() => {
        if (chartRef.current) {
            if (chartInstanceRef.current) {
                chartInstanceRef.current.destroy();
            }
            const ctx = chartRef.current.getContext('2d');
            chartInstanceRef.current = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: currentData.labels,
                    datasets: [{
                        label: t('charts.revenueLabel', { unit }),
                        data: currentData.data,
                        backgroundColor: 'rgba(106, 112, 71, 0.6)',
                        borderColor: 'rgba(106, 112, 71, 1)',
                        borderWidth: 1,
                        borderRadius: 5,
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: { 
                                color: '#757575',
                                callback: function(value) {
                                    return value + unit;
                                }
                            },
                            grid: { color: '#e0e0e0' }
                        },
                        x: {
                            ticks: { color: '#757575' },
                            grid: { display: false }
                        }
                    },
                    plugins: {
                        legend: { display: false }
                    }
                }
            });
        }
        return () => {
            if (chartInstanceRef.current) {
                chartInstanceRef.current.destroy();
            }
        };
    }, [language, t, unit, currentData]);

    return (
        <div className="chart-container">
            <h3 className="chart-title">{t('charts.revenueTitle')}</h3>
            <div className="chart-wrapper">
                <canvas ref={chartRef}></canvas>
            </div>
        </div>
    );
};