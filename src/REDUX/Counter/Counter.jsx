import { useSelector, useDispatch } from "react-redux";
import { INC, DEC } from "../Counter/CounterSlice";

const Counter = () => {

    const count = useSelector((state) => state.counter);
    const dispatch = useDispatch();

    return (

        <center>
            <h1>Counter</h1>
            <h2>{count}</h2>
            <button onClick={() => dispatch(INC())}>INCREMENT</button>
            <button onClick={() => dispatch(DEC())}>DECREMENT</button>
        </center>

    );
};

export default Counter;
