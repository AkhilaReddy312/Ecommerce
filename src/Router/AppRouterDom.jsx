// import React from "react";
// import { Routes, Route } from "react-router-dom";
// import { Home } from "../Pages/Home";
// import { Products } from "../Pages/Products";
// import SingleProduct from "../Features/ProductsList/SingleProduct";
// import { Cart } from "../Pages/Cart";
// import { Blog } from "../Pages/Blog";
// import { UserForm } from "../Pages/UserForm";
// import Cards from "../Components/Cards";
// import { Login } from "../Features/Authentication/Login";
// import { SignUp } from "../Features/Authentication/SignUp";


// const AppRouterDom = () => {
//     return (
//         <Routes>
//             <Route path="/" element={<UserForm />} />
//             <Route path="home" element={<Home />} />
//             <Route path="products" element={<Products />} />
//             <Route path="products/:id" element={<SingleProduct />} />
//             <Route path="cart" element={<Cart />} />
//             <Route path="blog" element={<Blog />} />
//             <Route path="userform" element={<UserForm />} />
//             <Route path="cards" element={<Cards />} />
//             <Route path="login" element={<Login />} />
//             <Route path="signup" element={<SignUp />} />

//             {/* <Route path="*" element={<h2 className="text-center mt-5">404 — Page not found</h2>} /> */}
//             {/* </Route> */}
//         </Routes>
//     );
// };

// export default AppRouterDom;
import React from "react";
import { Routes, Route } from "react-router-dom";
import { Products } from "../Pages/Products";
import SingleProduct from "../Features/ProductsList/SingleProduct";
import { Home } from "../Pages/Home";
import { Blog } from "../Pages/Blog";
import { UserForm } from "../Pages/UserForm";
import { UserList } from "../Pages/UserList";
import Cards from "../Components/Cards";
import { Login } from "../Features/Authentication/Login";
import { SignUp } from "../Features/Authentication/SignUp";
import Cart from "../Pages/Cart";

const AppRouterDom = () => {
    return (
        <Routes>
            <Route path="/" element={<UserForm />} />
            <Route path="home" element={<Home />} />
            <Route path="products" element={<Products />} />
            <Route path="products/:id" element={<SingleProduct />} />
            <Route path="cart" element={<Cart />} />
            <Route path="blog" element={<Blog />} />
            <Route path="userform" element={<UserForm />} />
            <Route path="users" element={<UserList />} />
            <Route path="cards" element={<Cards />} />
            <Route path="login" element={<Login />} />
            <Route path="signup" element={<SignUp />} />
        </Routes>
    );
};

export default AppRouterDom;
