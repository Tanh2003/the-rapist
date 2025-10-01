import { useState, useEffect, useRef, useMemo } from 'react';
import Chart from 'chart.js/auto';
import { StatCard } from '../StatCard';
import { useLanguage } from '../../contexts/LanguageContext';

// Reusable Chart Component
const ChartComponent = ({ type, data, options, title, className = '' }) => {
    const chartRef = useRef(null);
    const chartInstanceRef = useRef(null);

    useEffect(() => {
        if (chartRef.current) {
            if (chartInstanceRef.current) {
                chartInstanceRef.current.destroy();
            }
            const ctx = chartRef.current.getContext('2d');
            chartInstanceRef.current = new Chart(ctx, { type, data, options });
        }
        return () => {
            if (chartInstanceRef.current) {
                chartInstanceRef.current.destroy();
            }
        };
    }, [type, data, options]);

    return (
        <div className={`chart-container ${className}`}>
            <h3 className="chart-title">{title}</h3>
            <div className="chart-wrapper">
                <canvas ref={chartRef}></canvas>
            </div>
        </div>
    );
};

// Ranked List Component
const RankedList = ({ title, items, valueFormatter = (val) => val }) => (
    <div className="ranked-list-container">
        <h3 className="chart-title">{title}</h3>
        <ul className="ranked-list">
            {items.map(item => (
                <li key={item.rank} className="ranked-list-item">
                    <span className="rank">#{item.rank}</span>
                    <div className="info">
                        <div className="name">{item.name}</div>
                        <div className="details">{item.details}</div>
                    </div>
                    <span className="value">{valueFormatter(item.value)}</span>
                </li>
            ))}
        </ul>
    </div>
);

export const Reports = () => {
    const { t, language, formatCurrency } = useLanguage();
    const [activeFilter, setActiveFilter] = useState('month');

    // Mock Data based on language
    const reportData = useMemo(() => ({
        kpi: {
            totalRevenue: language === 'jp' ? 12855000 : 2056800000,
            newCustomers: 52,
            avgRevenuePerCustomer: language === 'jp' ? 85700 : 13712000,
            mostPopularService: t('services.data.hotStone')
        },
        revenueTrend: {
            labels: t('reports.revenueTrendLabels', { returnObjects: true }),
            data: language === 'jp' ? [120, 190, 150, 220, 180, 250, 230, 300] : [19.2, 30.4, 24, 35.2, 28.8, 40, 36.8, 48]
        },
        revenueByCategory: {
            labels: [t('services.categories.body'), t('services.categories.therapy'), t('services.categories.facial'), t('services.categories.package'), t('reports.products')],
            data: [45, 25, 15, 10, 5]
        },
        topServices: [
            { rank: 1, name: t('services.data.hotStone'), details: t('reports.sessions', { count: 150 }), value: language === 'jp' ? 1125000 : 180000000 },
            { rank: 2, name: t('services.data.thai'), details: t('reports.sessions', { count: 120 }), value: language === 'jp' ? 600000 : 96000000 },
            { rank: 3, name: t('services.data.neckShoulder'), details: t('reports.sessions', { count: 95 }), value: language === 'jp' ? 427500 : 68400000 },
            { rank: 4, name: t('services.data.facial'), details: t('reports.sessions', { count: 80 }), value: language === 'jp' ? 640000 : 102400000 },
            { rank: 5, name: t('reports.lemongrassOil'), details: t('reports.units', { count: 200 }), value: language === 'jp' ? 500000 : 80000000 }
        ],
        topCustomers: [
            { rank: 1, name: '吉田 あゆみ (KH005)', details: t('reports.visits', { count: 15 }), value: language === 'jp' ? 152000 : 24320000 },
            { rank: 2, name: '伊藤 さくら (KH001)', details: t('reports.visits', { count: 12 }), value: language === 'jp' ? 98000 : 15680000 },
            { rank: 3, name: '加藤 健 (KH002)', details: t('reports.visits', { count: 10 }), value: language === 'jp' ? 75000 : 12000000 },
            { rank: 4, name: 'reports.otherVip', details: t('reports.visits', { count: 8 }), value: language === 'jp' ? 61000 : 9760000 },
            { rank: 5, name: '木村 拓也 (KH004)', details: t('reports.visits', { count: 5 }), value: language === 'jp' ? 45000 : 7200000 }
        ]
    }), [language, t]);

    const lineChartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: { beginAtZero: true, ticks: { callback: value => `${value}${language === 'jp' ? t('reports.yenUnit') : t('reports.vndUnit')}` } },
        },
        plugins: { legend: { display: false } },
        elements: {
            line: { tension: 0.3, borderColor: 'var(--brand-green)', borderWidth: 3 },
            point: { radius: 4, backgroundColor: 'var(--brand-green)' }
        }
    };

    const doughnutChartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { position: 'right' }
        }
    };

    return (
        <>
            <div className="page-header">
                <h2>{t('reports.title')}</h2>
            </div>
            <div className="reports-toolbar">
                <div className="date-filter-group">
                    <button className={activeFilter === 'week' ? 'active' : ''} onClick={() => setActiveFilter('week')}>{t('reports.thisWeek')}</button>
                    <button className={activeFilter === 'month' ? 'active' : ''} onClick={() => setActiveFilter('month')}>{t('reports.thisMonth')}</button>
                    <button className={activeFilter === 'year' ? 'active' : ''} onClick={() => setActiveFilter('year')}>{t('reports.thisYear')}</button>
                </div>
                <div className="custom-date-range">
                    <span>{t('reports.selectPeriod')}:</span>
                    <input type="date" />
                    <span>～</span>
                    <input type="date" />
                </div>
            </div>

            <div className="stats-grid">
                <StatCard icon="payments" title={t('reports.kpi.totalRevenue')} value={formatCurrency(reportData.kpi.totalRevenue)} description={t('reports.kpi.inPeriod')} />
                <StatCard icon="person_add" title={t('reports.kpi.newCustomers')} value={reportData.kpi.newCustomers} description={t('reports.kpi.customersUnit')} />
                <StatCard icon="receipt_long" title={t('reports.kpi.avgRevenue')} value={formatCurrency(reportData.kpi.avgRevenuePerCustomer)} description={t('reports.kpi.avgRevenueDesc')} />
                <StatCard icon="star" title={t('reports.kpi.popularService')} value={reportData.kpi.mostPopularService} description={t('reports.kpi.mostPopular')} />
            </div>

            <div className="reports-grid">
                <ChartComponent
                    type="line"
                    title={t('charts.revenueTitle')}
                    data={{
                        labels: reportData.revenueTrend.labels,
                        datasets: [{ label: t('charts.revenueLabel', { unit: language === 'jp' ? t('reports.yenUnit') : t('reports.vndUnit') }), data: reportData.revenueTrend.data, fill: false }]
                    }}
                    options={lineChartOptions}
                />
                <ChartComponent
                    type="doughnut"
                    title={t('reports.revenueByCategory')}
                    className="half-width"
                    data={{
                        labels: reportData.revenueByCategory.labels,
                        datasets: [{
                            data: reportData.revenueByCategory.data,
                            backgroundColor: ['#6A7047', '#8F9668', '#B5BC8B', '#DCD8D0', '#5d4037']
                        }]
                    }}
                    options={doughnutChartOptions}
                />
                 <RankedList
                    title={t('reports.topServices')}
                    items={reportData.topServices}
                    valueFormatter={formatCurrency}
                />
                <RankedList
                    title={t('reports.topCustomers')}
                    items={reportData.topCustomers}
                    valueFormatter={formatCurrency}
                />
            </div>
        </>
    );
};