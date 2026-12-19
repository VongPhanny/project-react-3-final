import React, { useEffect, useState } from 'react'
// import Navbar from '../components/Navbar'
import axios from 'axios'
import { Link } from 'react-router'
import useFetch from '../hook/useFetch'
import Loading from '../components/Loading'

function Home () {

    const {data, erro, loading} = useFetch("https://fakestoreapi.com/products")

    if(erro){
        return <div>{erro}</div>
    }

    if(loading){
        return <Loading/>
    }

    return (
        <>
            {/* Hero  */}
            <section className='bg-primary text-white py-47 p-public'>
                <h1 className=' uppercase font-bold text-6xl mb-3'>discover amazing Products</h1>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Error  esse repudiandae impedit quas reiciendis <br/> corrupti necessitatibus? Expedita ea animi neque vero delectus repellat, provident facilis.</p>
                <div className='mt-8'>
                    <button className='btn-navar bg-secondary text-primary font-medium px-5'>Shoop Now</button>
                </div> 
            </section>

            {/* product card  */}
            <section className='p-public bg-secondary py-13'>
                <h3 className='font-bold text-center text-4xl'>Feature Product</h3>

                <div className='mt-6 gap-4 grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>

                    {
                        data.map((item) =>(
                            <Link to={`/products/${item.id}`} key={item.id} className='bg-white shadow-lg rounded-lg p-5'>
                                <img className='w-full h-[280px] object-contain p-4 border rounded-lg' src={item.image} alt="" />
                                <div className='text-center mt-2'>
                                    <p className='line-clamp-1'>{item.title}</p>
                                    <p className='text-red-600 font-bold mt-2'>${item.price}</p>
                                
                                </div>
                            </Link>
                        ))
                    }
                </div>
            </section>
        </>
    )
}
export default Home




// rface => const
// rfce  => funtion 
