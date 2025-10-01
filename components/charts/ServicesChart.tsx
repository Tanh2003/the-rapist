import { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import { useLanguage } from '../../contexts/LanguageContext';

export const ServicesChart = () => {
    const chartRef = useRef(null);
    const chartInstanceRef = useRef(null);
    const { t } = useLanguage();

    const chartLabels = [
        t('charts.serviceLabels.thai'),
        t('charts.serviceLabels.hotStone'),
        t('charts.serviceLabels.neck'),
        t('charts.serviceLabels.foot'),
    ];

    useEffect(() => {
        if (chartRef.current) {
            if (chartInstanceRef.current) {
                chartInstanceRef.current.destroy();
            }
            const ctx = chartRef.current.getContext('2d');
            chartInstanceRef.current = new Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: chartLabels,
                    datasets: [{
                        label: t('charts.sessionsLabel'),
                        data: [300, 150, 220, 80],
                        backgroundColor: [
                            '#6A7047',
                            '#8F9668',
                            '#B5BC8B',
                            '#DCD8D0'
                        ],
                        hoverOffset: 4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: {
                                color: '#333'
                            }
                        }
                    }
                }
            });
        }
        return () => {
            if (chartInstanceRef.current) {
                chartInstanceRef.current.destroy();
            }
        };
    }, [t, chartLabels]);

    return (
        <div className="chart-container">
            <h3 className="chart-title">{t('charts.serviceTitle')}</h3>
            <div className="chart-wrapper">
                 <canvas ref={chartRef}></canvas>
            </div>
        </div>
    );
};