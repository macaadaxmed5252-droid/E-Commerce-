import { configureStore } from "@reduxjs/toolkit";
import Cart from "../Reducer/Cart";


const store = configureStore ({
    reducer: {
        WorkCart: Cart
    }
})

export default store