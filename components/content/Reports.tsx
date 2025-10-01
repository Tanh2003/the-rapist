import { useState, useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import { StatCard } from '../StatCard';

// Helper function to format currency
const formatCurrency = (value) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);

// Mock Data
const kpiData = {
    totalRevenue: 128550000,
    newCustomers: 52,
    avgRevenuePerCustomer: 857000,
    mostPopularService: 'Massage đá nóng'
};

const revenueTrendData = {
    labels: ['Tuần 1', 'Tuần 2', 'Tuần 3', 'Tuần 4', 'Tuần 5', 'Tuần 6', 'Tuần 7', 'Tuần 8'],
    data: [12, 19, 15, 22, 18, 25, 23, 30]
};

const revenueByCategoryData = {
    labels: ['Massage Body', 'Trị liệu', 'Chăm sóc da', 'Gói dịch vụ', 'Sản phẩm'],
    data: [45, 25, 15, 10, 5]
};

const topServicesData = [
    { rank: 1, name: 'Massage đá nóng', details: '150 lượt', value: 112500000 },
    { rank: 2, name: 'Massage Thái truyền thống', details: '120 lượt', value: 60000000 },
    { rank: 3, name: 'Trị liệu Cổ-Vai-Gáy', details: '95 lượt', value: 42750000 },
    { rank: 4, name: 'Chăm sóc da mặt chuyên sâu', details: '80 lượt', value: 64000000 },
    { rank: 5, name: 'Tinh dầu sả chanh (50ml)', details: '200 sản phẩm', value: 50000000 }
];

const topCustomersData = [
    { rank: 1, name: 'Hoàng Thị Thu (KH005)', details: '15 giao dịch', value: 15200000 },
    { rank: 2, name: 'Nguyễn Thị Lan (KH001)', details: '12 giao dịch', value: 9800000 },
    { rank: 3, name: 'Trần Văn Bình (KH002)', details: '10 giao dịch', value: 7500000 },
    { rank: 4, name: 'Một Khách Hàng VIP Khác', details: '8 giao dịch', value: 6100000 },
    { rank: 5, name: 'Phạm Văn Dũng (KH004)', details: '5 giao dịch', value: 4500000 }
];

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
    const [activeFilter, setActiveFilter] = useState('month');

    const lineChartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: { beginAtZero: true, ticks: { callback: value => `${value}tr` } },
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
                <h2>Thống kê và báo cáo</h2>
            </div>
            <div className="reports-toolbar">
                <div className="date-filter-group">
                    <button className={activeFilter === 'week' ? 'active' : ''} onClick={() => setActiveFilter('week')}>Tuần này</button>
                    <button className={activeFilter === 'month' ? 'active' : ''} onClick={() => setActiveFilter('month')}>Tháng này</button>
                    <button className={activeFilter === 'year' ? 'active' : ''} onClick={() => setActiveFilter('year')}>Năm nay</button>
                </div>
                <div className="custom-date-range">
                    <span>Hoặc chọn khoảng ngày:</span>
                    <input type="date" />
                    <span>-</span>
                    <input type="date" />
                </div>
            </div>

            <div className="stats-grid">
                <StatCard icon="payments" title="Tổng doanh thu" value={formatCurrency(kpiData.totalRevenue)} description="trong kỳ đã chọn" />
                <StatCard icon="person_add" title="Khách hàng mới" value={kpiData.newCustomers} description="khách hàng" />
                <StatCard icon="receipt_long" title="DT / Khách hàng" value={formatCurrency(kpiData.avgRevenuePerCustomer)} description="doanh thu trung bình" />
                <StatCard icon="star" title="Dịch vụ phổ biến" value={kpiData.mostPopularService} description="được yêu thích nhất" />
            </div>

            <div className="reports-grid">
                <ChartComponent
                    type="line"
                    title="Xu hướng doanh thu"
                    data={{
                        labels: revenueTrendData.labels,
                        datasets: [{ label: 'Doanh thu (triệu)', data: revenueTrendData.data, fill: false }]
                    }}
                    options={lineChartOptions}
                />
                <ChartComponent
                    type="doughnut"
                    title="Cơ cấu doanh thu theo loại"
                    className="half-width"
                    data={{
                        labels: revenueByCategoryData.labels,
                        datasets: [{
                            data: revenueByCategoryData.data,
                            backgroundColor: ['#6A7047', '#8F9668', '#B5BC8B', '#DCD8D0', '#5d4037']
                        }]
                    }}
                    options={doughnutChartOptions}
                />
                 <RankedList
                    title="Top 5 Dịch vụ & Sản phẩm"
                    items={topServicesData}
                    valueFormatter={formatCurrency}
                />
                <RankedList
                    title="Top 5 Khách hàng"
                    items={topCustomersData}
                    valueFormatter={formatCurrency}
                />
            </div>
        </>
    );
};
