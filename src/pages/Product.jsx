import React from 'react'
import axios from 'axios'
import { useState, useEffect } from 'react'
import Footer from '../Components/Footer'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { AddToCart } from '../Redux/Reducer/Cart'
// import ViewDetails from './ViewDetails'


function Product() {
    const [Prodects, setProdects] = useState([])
    const [Search, setSearch] = useState("")
    const Dispatch = useDispatch ();

    const navigate = useNavigate()

    

    useEffect(() => {
        axios.get("https://api.escuelajs.co/api/v1/products").then((res) => {
            setProdects(res.data)
        }).catch((err) => {
            console.log(err)
        })
    }, [])

    const filterProdects = Prodects.filter((item) => 
         item.title.toLowerCase().includes(Search.toLowerCase())

        
    )

    

    return (
        <>
            {/* <h1>Product Page </h1> */}

            <div>
                <input placeholder='Search' className='w-[400px] h-10 pl-2 rounded-lg bg-purple-200 m-auto mt-10 ml-140' onChange={(e) => setSearch (e.target.value)} type="text" />
            </div>

            
            <div className='grid grid-cols-4 gap-6 ml-10 mt-10 '>
                {
                    filterProdects.map((item) => {
                        return (
                            <div key={item.id} className='border-2 border-black w-[320px] h-[450px] rounded-lg hover:shadow-xl hover:shadow-black hover:-translate-y-2 transform duration-500 cursor-pointer'>
                                <img className='w-[250px] h-[200px] m-auto mt-3' src={item.images[0]} alt="" />
                                <h1 className='text-xl font-semibold py-2 px-5'>{item.title}</h1>
                                {/* <h1>{item.description}</h1> */}
                                <h1 className='text-xl text-red-400 font-semibold py- px-5'>${item.price}</h1>
                                <h1>{item.rating}</h1>
                                 
                                 <button onClick={() => navigate(`/Product/${item.id}`)} className='bg-green-700 w-[270px] h-[50px] m-auto mt-3 rounded-lg text-white ml-7 hover:bg-black text-xl cursor-pointer' >View Details</button>
                                 <button onClick={() => Dispatch(AddToCart(item))} className='bg-green-700 w-[270px] h-[50px] m-auto mt-3 rounded-lg text-white ml-7 hover:bg-black text-xl cursor-pointer' >Add to Cart</button>

                            </div>
                        )
                    })
                }



            </div>

            <Footer />
        </>
    )
}

export default Product