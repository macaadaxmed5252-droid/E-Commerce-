import axios from 'axios'
import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../Components/Footer'

function Home() {

  // ✅ 1. Slider images
  const [images, setImages] = useState([])

  // ✅ 2. Current slider index
  const [current, setCurrent] = useState(0)

  // ✅ 3. Products for grid
  const [data, setData] = useState([])

  // ✅ Fetch ALL products (hal API, laba state ayaan ka buuxinaynaa)
  const fetchProducts = () => {
    axios
      .get("https://api.escuelajs.co/api/v1/products")
      .then((res) => {
        setImages(res.data) // 🔹 slider
        setData(res.data)   // 🔹 grid
      })
      .catch((err) => {
        console.log(err)
      })
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  // ✅ Next image
  const nextimg = () => {
    setCurrent(current === images.length - 1 ? 0 : current + 1)
  }

  // ✅ Previous image
  const previmg = () => {
    setCurrent(current === 0 ? images.length - 1 : current - 1)
  }

  return (
    <>
      {/* ================= SLIDER SECTION ================= */}
      {images.length > 0 && (
        <div
          style={{
            backgroundImage: `url(${images[current].images[0]})`, // ✅ hal image
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            width: "100%",
            height: "90vh",
          }}
          className="mt-10"
        >

                
          <div className="pt-120 flex gap-4 justify-center items-center">
            <button
              className="w-[120px] h-[45px] bg-gradient-to-br from-rose-800 to-purple-700 text-2xl text-white rounded-lg"
              onClick={nextimg}
            >
              Next
            </button>

            <button
              className="w-[120px] h-[45px] bg-gradient-to-br from-rose-800 to-purple-700 text-2xl text-white rounded-lg"
              onClick={previmg}
            >
              Prev
            </button>
          </div>
        </div>
      )}

      <h1 className='text-5xl font-semibold pl-17 pt-10 text-purple-600'>Related products</h1>

      {/* ================= PRODUCTS GRID ================= */}
      <div className="grid grid-cols-3 gap-4 mt-10 ml-17">
        {data.slice(0, 3).map((item) => (
          <div key={item.id}>
            {/* ✅ item.images waa array → images[0] */}
            <img
              className="w-[400px] rounded-lg"
              src={item.images[0]}
              alt={item.title}
            />

            <h2 className='text-xl font-semibold '>{item.title}</h2>
            {/* <p>{item.description}</p> */}
            <p className='text-xl text-red-600 font-semibold py-2 px-'>${item.price}</p>
          </div>
        ))}

       
      </div>

      <div className='mt-10 ml-312 mb-10'>
       <Link to="/ExploreMore" className='text-2xl font-normal bg-gradient-to-br from-rose-900 to-purple-900 p-2 rounded-lg text-white m-auto '>Explore More</Link>

      </div>

      <Footer />
    </>
  )
}

export default Home
