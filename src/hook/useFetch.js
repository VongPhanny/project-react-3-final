import React, { useEffect, useState } from 'react'
import axios from 'axios'

const useFetch = (url) => {
    
    const [data, setData] = useState(null)
    const [erro, setErro] = useState(null)
    const [loading, setLoading] = useState(true)


    useEffect(() => {
        async function fetchData(){
            try{
                let response = await axios.get(url)
                setData(response.data)
            } catch(err){
                setErro("Can not get Data")
            }finally{
                setLoading(false)
            }
        }
        fetchData()
    }, [])
    // key : value 
    return{
        data,
        erro,
        loading
    } 
    

}

export default useFetch