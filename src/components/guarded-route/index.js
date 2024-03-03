import { Outlet, useNavigate } from 'react-router-dom';

const GuardedRoutes = () => {
    const navigate = useNavigate();

    return localStorage.getItem("admin_token") != null ? <Outlet/> : navigate('/')
};

export default GuardedRoutes;
