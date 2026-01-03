import React from 'react'
import { Link } from 'react-router-dom'
import { FaCartArrowDown } from "react-icons/fa";
import { useSelector } from 'react-redux';
function Header() {
    const CartValue = useSelector((state) => state.WorkCart.Cartitems);

    return (
        <>
       <header className='bg-gradient-to-br from-rose-900 to-purple-900 w-[60%] h-[70px] m-auto rounded-[50px] text-white flex justify-between px-5 py-4 mt-5'> 

        <h1 className='font-semibold italic text-3xl'>Hayat Market</h1>

        <ul className='text-white flex gap-5 text-xl mr-3 '>
            <li className='transform hover:scale-110 duration-500 hover:text-black'><Link to="/">Home</Link></li>
            <li className='transform hover:scale-110 duration-500 hover:text-black'><Link to="/Product">Product</Link></li>
            <li className='transform hover:scale-110 duration-500 hover:text-black'><Link to="/Blog">Blog</Link></li>
            <li className='text-3xl mt-1 transform duration-500 hover:text-black'><Link to="/Cart"><FaCartArrowDown /> <span className='text-white text-2xl font-semibold absolute top-4 right-82'>{CartValue.length}</span></Link></li>

        </ul>
       </header>
           
        </>
    )
}

export default Header