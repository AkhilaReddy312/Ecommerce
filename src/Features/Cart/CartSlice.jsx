import { createSlice } from "@reduxjs/toolkit";
const productsCart = localStorage.getItem("cart");
const cartValue = productsCart ? JSON.parse(productsCart) : [];
let CartSlice = createSlice({
    name: "cart",
    initialState: cartValue,
    reducers: {
        AddToCart: (state, action) => {
            const existingProduct = state.find(
                (item) => item.id === action.payload.id
            )


            if (existingProduct) {
                existingProduct.quantity += 1;
            } else {
                state.push({ ...action.payload, quantity: 1 });
            }
        },

        // RemoveFromCart: (state, action) => {
        //     const existingProduct = state.find(
        //         (item) => item.id === action.payload
        //     );

        //     if (existingProduct && existingProduct.quantity > 1) {
        //         existingProduct.quantity -= 1;
        //     }
        // },
        REMOVE: (state, action) => {
            let product = action.payload
            let updatedCart = state.filter(item => item.id != product)
            localStorage.setItem('cartData', JSON.stringify(updatedCart))
            return updatedCart
        },

        Increment: (state, action) => {
            const product = state.find(
                item => item.id === action.payload
            );

            product && (product.quantity += 1);
        },

        Decrement: (state, action) => {
            const product = state.find(
                item => item.id === action.payload
            );

            if (product.quantity > 1) {
                product.quantity -= 1
            } else {
                return state.filter(item => item.id !== action.payload);
            }



        }
    }
})

export const { AddToCart, REMOVE, Increment, Decrement } = CartSlice.actions;
export default CartSlice.reducer;
// import { createSlice } from "@reduxjs/toolkit";
// let cartData = JSon.parse(localStorage.getItem('cartData') || [])
// let CartSlice = createSlice({
//     name: "cart",
//     initialState: cartData,
//     reducers: {
//         ADDTOCART: (state, action) => {
//             let product = action.payload
//             let existingitem = state.find((item) => item.id == product.id)
//             if (existingitem) {
//                 existingitem.quantity += 1
//             }
//             else {
//                 state.push(product)
//             }
//             localStorage.setItem("cartdata", JSON.stringify(state))
//         },

//         REMOVE:
//     }
// })