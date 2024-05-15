import React from "react";
import { Navigate, Outlet } from "react-router";


const PrivateRout = () => {
    const user = localStorage.getItem('user');
    return user ? <Outlet/> : <Navigate to="/login"/>
}

export default PrivateRout;