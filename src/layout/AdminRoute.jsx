import React from 'react'
import { Navigate } from 'react-router'

const AdminRoute = ({ children}) => {
    const token = localStorage.getItem("token")
    const role = localStorage.getItem("role")

    if (token !== null && role === "admin"){
        return children
    } else {
        return <Navigate to="/"/>
    }
}

export default AdminRoute