import { LogOut, Menu, Settings, X } from "lucide-react"
import { useState } from "react"
import { NavLink, useNavigate } from "react-router"

function Navbar() {
    const [isActive, setIsActive] = useState(false) 
    const navigate = useNavigate()

    function openSidebar() {
        setIsActive(true)
    }
    function closeSidebar() {
        setIsActive(false)
    }
    function handleLogOute(){
        localStorage.removeItem("token")
        localStorage.removeItem("role")
        navigate("/login")
    }

    return (

        <>  
            {/* == Navbar ==    */}
            <div className="bg-white sticky top-0 shadow flex justify-between items-center p-public py-2 z-10">
                {/* logo  */}
                <div className="flex items-center">

                    <button onClick={openSidebar} className="btn-navbar block md:hidden">
                        <Menu/>
                    </button>

                    <h3 className="font-bold text-2xl hidden md:block">
                        Store 
                    </h3>
                </div>

                {/* menu  */}
                <nav className="space-x-5 hidden md:block"> 
                    <NavLink to={'/'} className={({isActive}) => isActive ? "underline" : ""}> Home </NavLink>
                    <NavLink to={'/about'} className={({isActive}) => isActive ? "underline" : ""}> About </NavLink>
                    <NavLink to={'/contact'} className={({isActive}) => isActive ? "underline" : ""}> Contact </NavLink>
                </nav> 
                {/* icon  */}
                
                <div className="flex items-center gap-2">
                    <button className="btn-navbar">
                        <Settings />
                    </button>
                    <button onClick={handleLogOute} className="btn-navbar bg-red-500 text-white">
                        <LogOut/>
                    </button>
                </div>
            </div>

            {/* == overlay ==  */}

            <div className="fixed bg-black/20 ">

            </div>

            {/* == Sidebar ==  */}
            <div className={`${isActive ? "left-0" : "-left-full"} md:hidden block bg-slate-800 w-[280px] fixed top-0 bottom-0 p-5 transition-all duration-300`}>
                <div className="text-right">
                    <button onClick={closeSidebar} className="btn-navbar rounded-full text-white border border-dashed bg-transparent hover:bg-slate-300/40"> 
                        <X/>
                    </button>
                </div>
                <hr className="border-white mt-4 mb-5" />

                <nav className="flex flex-col gap-1"> 
                    <NavLink to={'/'} className={({isActive}) => isActive ? "bg-slate-400/40 text-white py-2 px-3.5 rounded" : "text-white py-2 px-3.5"}> Home </NavLink>
                    <NavLink to={'/about'} className={({isActive}) => isActive ?"bg-slate-400/40 text-white py-2 px-3.5 rounded" : "text-white py-2 px-3.5"}> About </NavLink>
                    <NavLink to={'/contact'} className={({isActive}) => isActive ? "bg-slate-400/40 text-white py-2 px-3.5 rounded" : "text-white py-2 px-3.5"}> Contact </NavLink>
                </nav>
            </div>
        </>
  )
}

export default Navbar

