import React from "react";
import {BrowserRouter, Routes, Route } from "react-router";
import  Home  from "./pages/Home";
import  {About}  from "./pages/About";
import  {Contact}  from "./pages/Contact";
import UserLayout from "./layout/UserLayout";
import ProductDetail from "./pages/ProductDetail";
import AuthLayout from "./layout/AuthLayout";
import Login from "./pages/Login";
import ProtectedRoute from "./layout/ProtectedRoute";
import AuthRoute from "./layout/AuthRoute";
import AdminLayout from "./layout/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import AdminRoute from "./layout/AdminRoute";
import Order from "./pages/admin/Order";
import Product from "./pages/admin/Product";

function App(){
  return(
    <>
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<ProtectedRoute>< UserLayout/></ProtectedRoute>}>
                    <Route index element={<Home/>}/>
                    <Route path='/about' element={<About/>}/>
                    <Route path='/contact' element={<Contact/>}/>
                    <Route path='/products/:id' element={<ProductDetail/>}/>
                </Route>

                <Route path='/login' element={<AuthRoute><AuthLayout /></AuthRoute>}>
                    <Route index element={<Login/>}/>
                </Route>
                {/* Auth  */}
                <Route path='/login' element={<AuthLayout/>}>
                    <Route index element={<Login/>}/>
                </Route>
                {/* Admin  */}
                <Route path='admin' element={<AdminRoute><AdminLayout/></AdminRoute> }> 
                    <Route index element={<Dashboard/>} />
                    <Route path='product' element={<Product/>} />
                    <Route path='order' element={<Order/>} />
                    {/* /admin/product  */}
                    {/* /admin/order  */}
                </Route>
            </Routes>
        </BrowserRouter>
    </>
  )
}

export default App



