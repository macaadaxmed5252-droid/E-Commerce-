import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { TiArrowBackOutline } from "react-icons/ti";
import axios from 'axios'

function ViewDetails() {

  const { id } = useParams()        // ✅ id ka imanaya URL
  const [data, setData] = useState(null)
  const [Product, setProduct] = useState([])

  const ReadApi = () => {
        axios.get("https://api.escuelajs.co/api/v1/products").then((res) => {
            setProduct(res.data);
        }).catch((err) => {
        console.log(err);
      });
    }

    useEffect(() => {
        ReadApi();
    }, [])


  useEffect(() => {
    axios
      .get(`https://api.escuelajs.co/api/v1/products/${id}`)
      .then((res) => {
        setData(res.data)
      })
      .catch((err) => console.log(err))
  }, [id])

  if (!data) return <h1>Loading...</h1>

  const cart = () => {
    alert("Successfully Your Product added to cart")
  }

  return ( 

    <div>

    <button className='text-7xl text-purple-500 ml-50 mt- w-[130px] h-[60px] mt-3 rounded-lg' onClick={() => window.history.back()}> <TiArrowBackOutline / ></button>


    <div className="mt-10 border-2 p-5 w-[400px] ml-150 mb-10">
      <img className="w-[400px] " src={data.images[0]} alt={data.title} />
      <h1 className='text-xl font-semibold'>{data.title}</h1>
      <p className='text-2xl text-red-500 font-semibold'>${data.price}</p>
      <p>{data.description} </p>

      <button onClick={cart} className='bg-purple-700 w-[270px] h-[50px] m-auto mt-8 rounded-lg text-white ml-7 hover:bg-black text-xl cursor-pointer'>Add to Cart</button>
    </div>

    <div>

    <div className="grid grid-cols-3 gap-4 mt-10 ml-17">
        {Product.slice(6, 9).map((item) => (
          <div key={item.id}>
            {/* ✅ item.images waa array → images[0] */}
            <img
              className="w-[400px] rounded-lg"
              src={item.images[0]}
              alt={item.title}
            />

            <h2 className='text-xl font-semibold '>{item.title}</h2>
            {/* <p>{item.description}</p> */}
            <p className='text-xl text-red-400 font-semibold py-2 px-'>${item.price}</p>
          </div>
        ))}
      </div>
    </div>

    

     </div>
  )
}

export default ViewDetails
