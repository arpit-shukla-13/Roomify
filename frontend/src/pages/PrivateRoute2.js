import React from "react";
import { Navigate, Outlet } from "react-router";


const PrivateRout2 = () => {
    const admin = localStorage.getItem('admin');
    return admin ? <Outlet/> : <Navigate to="/adminlogin"/>
}

export default PrivateRout2;