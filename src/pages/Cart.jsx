import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import {removeFromCart} from '../Redux/Reducer/Cart'
function Cart () {
    const dispatch = useDispatch();
    const cart = useSelector((state) => state.WorkCart.Cartitems);

    const total = cart.reduce((Sum, item) =>  Sum + Number (item.price), 0 );

    const handleremove = (id) => {
        dispatch(removeFromCart(id));
    }

    return (
        <>
            <h1 className="text-5xl text-center font-semibold pt-10">Cart page</h1>

            {/* <div className="flex gap-10 border-2 border-black p-10 w-[900px] h-[400px] mb-10 mt-10 ml-25 rounded-2xl">
            <img  className="w-[300px] h-[300px]" src="https://i.pinimg.com/736x/67/73/29/677329a6828e967aed71eb2e67c90e6d.jpg" alt="" />
            <div className="pt-30 flex gap-5">
            <h1 className="text-3xl font-bold ">MackBook</h1>
            <p className="text-xl text-red-500 pt-1">$500</p>
            <button className="bg-purple-700 w-[100px] h-[50px]  rounded-lg text-white ml-4 hover:bg-black text-xl duration-500  cursor-pointer" >Remove</button>
            </div> 

            
        </div> */}

        <div>
            {
                cart.map((item) => (
                    <div className="flex gap-10 border-2 border-black p-10 w-[900px] h-[400px] mb-10 mt-10 ml-25 rounded-2xl">
                    <img  className="w-[300px] h-[300px]" src={item.images} alt="" />
                    <div className="pt-30 flex gap-5">
                    <h1 className="text-3xl font-bold ">{item.title}</h1>
                    <p className="text-xl text-red-500 pt-1">${item.price}</p>
                    <button onClick={() => handleremove(item.id)} className="bg-purple-700 w-[100px] h-[50px]  rounded-lg text-white ml-4 hover:bg-black text-xl duration-500  cursor-pointer" >Remove</button>
                    </div>

                </div>
                ))
            }

        </div>

        <div>
            <div className="w-[900px] mt-10 ml-25 ">
                <hr />

                <p className="mt-4 text-4xl mb-10">
                    Total: ${total}
                </p>


            </div>
        </div>
        
        </>
    )
}

export default Cart