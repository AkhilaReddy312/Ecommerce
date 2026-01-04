import { useContext } from "react"
import { SubChild } from "../Context/SubChild"
export const Child = () => {
    return (
        <>
            <h1>THIS IS CHILD DATA</h1>
            <SubChild />
        </>
    )
}