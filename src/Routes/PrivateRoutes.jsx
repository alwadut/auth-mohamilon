import React, { useContext } from 'react';
import Orders from '../Component/Orders/Orders';
import { AuthContext } from '../Component/AuthProvider/AuthProvider';
import { Navigate, replace } from 'react-router-dom';

const PrivateRoutes = ({children}) => {

    const {user,loading} = useContext(AuthContext);

    if(loading){
        return <span className="loading loading-spinner loading-xl"></span>
    }

    if(user){
        return children;
    }
    
        
            
 
    return (
        <div>
            
        </div>
    );
};

export default PrivateRoutes;