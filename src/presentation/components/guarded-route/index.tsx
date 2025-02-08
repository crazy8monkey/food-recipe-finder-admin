import React from 'react';
import { Navigate } from 'react-router-dom';

interface GuardedRouteInterface {
    children: React.ReactNode;
  }

const GuardedRoute: React.FC<GuardedRouteInterface> = ({ children }) => {
    
    if (localStorage.getItem("admin_token") == null) {
        return <Navigate to='/' />;
    }
    
    return <>{children}</>;
};

export default GuardedRoute;
