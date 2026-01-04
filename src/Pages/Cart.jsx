import { useSelector, useDispatch } from "react-redux";
import { Decrement, Increment } from "../Features/Cart/CartSlice";
import { useEffect } from "react";

const Cart = () => {
    const cartItems = useSelector((state) => state.cart);
    const dispatch = useDispatch();
    const Total = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity, 0);

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cartItems));
    }, [cartItems]);

    return (
        <div className="container my-5">
            <h3>My Cart</h3>
            {
                cartItems.map((item) => (
                    <div key={item.id} className="d-flex align-items-center border p-3 my-3">
                        <img src={item.thumbnail} alt={item.title} width="100" height="100" />
                        <div className="ms-3 flex-grow-1">
                            <h5>{item.title}</h5>
                            <p>$ {item.price}</p>
                            <p><strong>Total: ${item.price * item.quantity}</strong></p>
                        </div>

                        <div className="d-flex align-items-center">
                            <button className="btn btn-secondary btn-sm" onClick={() => dispatch(Decrement(item.id))}>DEC</button>

                            <span className="mx-3">{item.quantity}</span>

                            <button className="btn btn-secondary btn-sm" onClick={() => dispatch(Increment(item.id))}>INC</button>
                        </div>
                    </div>
                ))}
            {cartItems.length > 0 && (
                <div className="text-end mt-4">
                    <h4>Total Price: ${Total}</h4>
                </div>
            )}
        </div>
    );
};

export default Cart;
