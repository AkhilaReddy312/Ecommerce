import { configureStore } from "@reduxjs/toolkit";
// import Counter from "./Counter/CounterSlice";
import CartOperation from "../Features/Cart/CartSlice"
// import { Products } from "../Pages/Products";
import productsOper from "./productFetch/ProductSlice"


export default configureStore({
    reducer: {
        cart: CartOperation,
        products: productsOper
    }
});

