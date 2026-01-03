import Footer from '../Components/Footer'
import { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Blog () {
    const [Prodect, setProdect] = useState([])
    const [data, setData] = useState([])

    const ReadApi = () => {
        axios.get("https://api.escuelajs.co/api/v1/products").then((res) => {
            setData(res.data);
        }).catch((err) => {
        console.log(err);
      });
    }

    useEffect(() => {
        ReadApi();
    }, [])

    const navigate = useNavigate()

    useEffect(() => {
        axios.get("https://api.escuelajs.co/api/v1/products").then((res) => {
            setProdect(res.data)
        }).catch((err) => {
            console.log(err)
        })
    }, [])
    

    return (
        <>

        <div>
            {
                Prodect.slice(0, 1).map((item) => (
                    <div className='border-2 w-[450px] h-[560px] m-auto mt-10' key={item.id}>
                        <img className=' w-[400px] m-auto mt-3 rounded-lg' src={item.images[0]} alt={item.title} />
                        <h1 className='text-xl pl-5 font-semibold pt-3'>{item.title}</h1>
                        
                        <p className='text-2xl text-red-600 font-semibold  pl-5'>${item.price}</p>

                        <button onClick={() => navigate(`/Blog/${item.id}`)} className='bg-green-700 w-[400px] h-[50px] m-auto mt-3 rounded-lg text-white ml-7 hover:bg-purple-600 text-xl cursor-pointer' >Read More Info</button>



                    </div>

                    
                ))
            }
        </div>

        <div>
            <h1 className='text-5xl font-semibold pt-10 pl-15  italic  '>Related new Product </h1>
        </div>

        <div>
            <div className="grid grid-cols-3 gap-4 mt-10 ml-17">
        {data.slice(3, 6).map((item) => (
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
           




            <Footer />
        </>
    )
}

export default Blog