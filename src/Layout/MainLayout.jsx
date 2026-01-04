// import React from "react";
// import Header from "../Components/Header";
// import Footer from "../Components/Footer";
// import AppRouterDom from "../Router/AppRouterDom";
// import { useLocation } from "react-router-dom";


// const MainLayout = () => {
//     let location = useLocation()
//     let hideComponent = ['/', '/signup', '/login']
//     let componentView = hideComponent.includes(location.pathname)


//     return (
//         <>
//             {!componentView && <Header />}
//             <AppRouterDom />
//             {!componentView && <Footer />}
//         </>
//     )
// };

// export default MainLayout;
import React from "react";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import AppRouterDom from "../Router/AppRouterDom";
import { useLocation } from "react-router-dom";

const MainLayout = () => {
    const location = useLocation();
    const hideComponent = ['/', '/signup', '/login'];
    const componentView = hideComponent.includes(location.pathname);

    return (
        <>
            {!componentView && <Header />}
            <AppRouterDom />
            {!componentView && <Footer />}
        </>
    );
};

export default MainLayout;

