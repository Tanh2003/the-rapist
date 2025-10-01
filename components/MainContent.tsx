import { Home } from './content/Home';
import { Employees } from './content/Employees';
import { Customers } from './content/Customers';
import { Services } from './content/Services';
import { Packages } from './content/Packages';
import { PointsVouchers } from './content/PointsVouchers';
import { History } from './content/History';
import { Reports } from './content/Reports';
import { Account } from './content/Account';
import { ChangePassword } from './content/ChangePassword';
import { SystemManagement } from './content/SystemManagement';


export const MainContent = ({ activeView }) => {
    switch (activeView) {
        case 'dashboard':
            return <Home />;
        case 'employees':
            return <Employees />;
        case 'customers':
            return <Customers />;
        case 'services':
            return <Services />;
        case 'packages':
            return <Packages />;
        case 'points-vouchers':
            return <PointsVouchers />;
        case 'history':
            return <History />;
        case 'reports':
            return <Reports />;
        case 'system':
            return <SystemManagement />;
        case 'account':
            return <Account />;
        case 'changePassword':
            return <ChangePassword />;
        default:
            return <Home />;
    }
};