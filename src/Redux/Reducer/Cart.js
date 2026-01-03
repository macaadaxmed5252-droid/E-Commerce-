import { createSlice } from "@reduxjs/toolkit";

const Cart = createSlice({
    name: "WorkCart",
    initialState: {
        Cartitems: JSON.parse(localStorage.getItem("cart") ) || [], 
    },
    reducers: {
        AddToCart: (state, action) => {
            const NewData = action.payload;
            state.Cartitems.push(NewData);

            localStorage.setItem("cart", JSON.stringify(state.Cartitems));

        }, 

        removeFromCart: (state, action) => {
            const id = action.payload;
            state.Cartitems = state.Cartitems.filter((item) => item.id !== id);

        }


    
    }
})

export const { AddToCart, removeFromCart } = Cart.actions;
export default Cart.reducer