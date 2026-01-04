import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useDispatch } from "react-redux";
import { AddToCart, REMOVE } from "../Cart/CartSlice";

const SingleProduct = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const dispatch = useDispatch()

    useEffect(() => {
        async function fetchProduct() {
            try {
                let res = await axios.get(`https://dummyjson.com/products/${id}`);
                setProduct(res.data);
            } catch (error) {
                console.error("Error fetching product:", error);
            }
        }

        fetchProduct();
    }, [id]);

    if (!product) return <h2 className="text-center mt-5">Loading.......!</h2>;

    return (
        <div className="container py-5">
            <h1>{product.title}</h1>
            <img
                src={product.thumbnail}
                alt={product.title}
                style={{ width: "300px", height: "300px", objectFit: "cover" }}
            />
            <p className="mt-3">{product.description}</p>
            <h3 className="mt-3">Price: ${product.price}</h3>

            <div className="mt-4">
                <button
                    className="btn btn-success me-3" onClick={() => dispatch(AddToCart(product))}>Add to Cart</button>
                <button className="btn btn-danger me-3" onClick={() => dispatch(REMOVE(product.id))}>REMOVE</button>

            </div >
        </div >
    );
};

export default SingleProduct;
