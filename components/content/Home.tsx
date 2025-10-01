import { StatCard } from '../StatCard';
import { RevenueChart } from '../charts/RevenueChart';
import { ServicesChart } from '../charts/ServicesChart';
import { useLanguage } from '../../contexts/LanguageContext';

export const Home = () => {
    const { t, formatCurrency } = useLanguage();
    
    const stats = [
        { icon: 'badge', title: t('home.totalStaff'), value: '24', description: t('home.employeesDesc') },
        { icon: 'groups', title: t('home.totalCustomers'), value: '1,280', description: t('home.customersDesc') },
        { icon: 'payments', title: t('home.monthlyRevenue'), value: formatCurrency(12800000), description: t('home.revenueDesc') },
        { icon: 'calendar_month', title: t('home.todayBookings'), value: '15', description: t('home.bookingsDesc') }
    ];

    return (
        <>
            <div className="page-header">
                <h2>{t('home.welcome')}</h2>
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
};