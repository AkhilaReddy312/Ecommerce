import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { FetchProducts } from "./ProductSlice"

export const ProductRedux = () => {
    let { items, loading, error } = useSelector(state => state.products)
    let dispatch = useDispatch()
    useEffect(() => {
        dispatch(FetchProducts())
    }, [dispatch])

    return (
        <>
            <center><h1>FETCH PRODUCTS</h1></center>
            <div className="container">
                <div className="row">
                    {items.map((product) => (
                        <div className="col-3 mb-3" key={product.id}>
                            <h5>{product.title}</h5>
                            <img
                                src={product.thumbnail}
                                height="200px"
                                width="100%"
                                alt={product.title}
                            />
                            <p>{product.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
} 