import React, { useState } from 'react'
import Sidebar from '../components/admin/Sidebar'
import TopMenu from '../components/admin/TopMenu'
import { Outlet } from 'react-router'

function AdminLayout() {

    const [toggle, setToggle] = useState(true)
    function handleToggle(){
        setToggle(!toggle)
    }
return (
    <div className='flex items-start'>
        <Sidebar isActive={toggle}  />
        <div className='grow'>
            <TopMenu toggle={handleToggle} />
            <Outlet/>
        </div>
    </div>
    )
}

export default AdminLayout