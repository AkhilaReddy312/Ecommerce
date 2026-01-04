import { useCounter } from "./useCounter"

export const CounterC = () => {
    let { count, INC, DEC } = useCounter()
    return (
        <>
            <center>
                <h1>CountValue: {count} </h1>
                <button className="btn btn-primary" onClick={() => INC()}>INC</button>
                <button className="btn btn-danger" onClick={() => DEC()}>DEC</button>
            </center>
        </>
    )
}