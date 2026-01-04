import { createContext } from "react"
import { Child } from "./Child";

export const dataContext = createContext();

export const Parent = () => {


    const mobiles = [
        { id: 1, title: "iPhone", desc: "Apple’s flagship phone", img: "/public/apple.jpeg", price: 80000 },
        { id: 2, title: "Vivo", desc: "High-performance Android phone", img: "/public/vivo.jpeg", price: 25000 },
        { id: 3, title: "IQOO", desc: "Classic durable smartphone", img: "/public/iqoo.jpeg", price: 18000 },
        { id: 4, title: "Pixel", desc: "Google’s clean Android experience", img: "/public/google.jpeg", price: 70000 },
        { id: 5, title: "Oppo", desc: "Apple’s flagship phone", img: "/public/oppo.jpeg", price: 80000 },
        { id: 6, title: "Realme", desc: "High-performance Android phone", img: "/public/realme.jpeg", price: 25000 },
        { id: 7, title: "IQOO", desc: "Classic durable smartphone", img: "/public/iqoo2.jpeg", price: 18000 },
        { id: 8, title: "Samsung", desc: "Google’s clean Android experience", img: "/public/galaxys25.jpeg", price: 70000 },
    ];

    return (
        <>
            <dataContext.Provider value={mobiles}>
                <center>
                    <Child />
                </center>
            </dataContext.Provider>
        </>
    )
}