import { Navigate, Outlet } from 'react-router-dom';
import { getAccessToken } from '../../../api/auth-tokens';

const GuardedRoute = () => {
    return getAccessToken() === null ? <Navigate to='/' /> : <Outlet />;
};

export default GuardedRoute;
