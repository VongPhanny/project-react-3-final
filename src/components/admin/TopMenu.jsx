import { Menu } from 'lucide-react'
import React from 'react'

const TopMenu = ({toggle}) => {
    return (
        <div className='bg-white shadow flex justify-between px-2 h-13 items-center'>
            <button onClick={toggle} className='btn-navbar'>
                <Menu/> 
            </button>
            <div className='btn-navbar bg-slate-800 text-white px-4'>
                ADMIN
            </div>
        </div>
  )
}

export default TopMenu