 import React from 'react'
import { NavLink } from 'react-router'

const Sidebar = ({isActive}) => {
  return (
    <div className={`bg-slate-800 ${isActive ? 'w-[270px]' : "w-0"} h-screen duration-300 overflow-hidden`}>

        <div className='text-white h-13 bg-slate-700 font-bold text-2xl flex justify-center items-center'>
            Store
        </div>

        <div className='flex flex-col'>
            <NavLink className={({isActive}) => isActive ? "px-5 py-3 bg-slate-700/50 text-white" : "px-5 py-3 text-white"} end to="/admin" >Dashboard</NavLink>
            <NavLink className={({isActive}) => isActive ? "px-5 py-3 bg-slate-700/50 text-white" : "px-5 py-3 text-white"} to="/admin/product">Products</NavLink>
            <NavLink className={({isActive}) => isActive ? "px-5 py-3 bg-slate-700/50 text-white" : "px-5 py-3 text-white"} to="/admin/order">Order</NavLink>
        </div>
    </div>
  )
}

export default Sidebar 