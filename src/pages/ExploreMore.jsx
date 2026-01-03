import axios from 'axios'
import React, { useState, useEffect } from 'react'
import Footer from '../Components/Footer'
function ExploreMore () {
    const [data, setData] = useState([])

    useEffect(() => {
        axios.get("https://api.escuelajs.co/api/v1/products").then((res) => {
            setData(res.data)
        }).catch((err) => {
            console.log(err)
        })
    }, [])
    
    return (
        <>

        <div className="grid grid-cols-3 gap-4 mt-10 ml-17">
        {data.slice(0, 9).map((item) => (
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

      <Footer />
            
        </>
    )
}

export default ExploreMore