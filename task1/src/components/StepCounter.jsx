import { useState } from "react";

function StepCounter({ initialValue = 0, step = 1 }) {
    const [count, setCount] = useState(initialValue);
    const [history, setHistory] = useState([]);
    const [operationCount, setOperationCount] = useState(0);

    const handleIncrement = () => {
        const newCount = count + step;
        setCount(newCount);
        setHistory((prev) => [...prev, newCount]);
        setOperationCount((prev) => prev + 1);
    };

    const handleDecrement = () => {
        const newCount = count - step;
        setCount(newCount);
        setHistory((prev) => [...prev, newCount]);
        setOperationCount((prev) => prev + 1);
    };

    const handleReset = () => {
        setCount(initialValue);
        setHistory([]);
        setOperationCount(0);
    };

    const lastFiveValues = history.slice(-5);

    return (
        <div style={{ border: "1px solid #ccc", padding: "20px", margin: "20px" }}>
            <h2>Step Counter</h2>
            <p><strong>Current count:</strong> {count}</p>
            <p><strong>Total operations:</strong> {operationCount}</p>
            <p><strong>Step:</strong> {step}</p>

            <button onClick={handleIncrement}>Increment</button>
            <button onClick={handleDecrement} style={{ marginLeft: "10px" }}>
                Decrement
            </button>
            <button onClick={handleReset} style={{ marginLeft: "10px" }}>
                Reset
            </button>

            <h3>Last 5 values:</h3>
            {lastFiveValues.length === 0 ? (
                <p>No history yet</p>
            ) : (
                <ul>
                    {lastFiveValues.map((value, index) => (
                        <li key={index}>{value}</li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default StepCounter;