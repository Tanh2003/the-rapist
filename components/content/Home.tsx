import { StatCard } from '../StatCard';
import { RevenueChart } from '../charts/RevenueChart';
import { ServicesChart } from '../charts/ServicesChart';

const stats = [
    { icon: 'badge', title: 'Tổng số nhân viên', value: '24', description: '+2 trong tháng này' },
    { icon: 'groups', title: 'Tổng số khách hàng', value: '1,280', description: '+50 trong tháng này' },
    { icon: 'payments', title: 'Doanh thu tháng', value: '128.000.000đ', description: '+12% so với tháng trước' },
    { icon: 'calendar_month', title: 'Lịch hẹn hôm nay', value: '15', description: '3 chưa xác nhận' },
];

export const Home = () => (
    <>
        <div className="page-header">
            <h2>Chào mừng trở lại, Admin!</h2>
        </div>
        <div className="stats-grid">
            {stats.map(stat => <StatCard key={stat.title} {...stat} />)}
        </div>
        <div className="charts-grid">
            <RevenueChart />
            <ServicesChart />
        </div>
    </>
);
