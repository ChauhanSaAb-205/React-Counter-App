import { useState } from "react";
import "./Counter.css";

function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => prev - 1);
  const reset = () => setCount(0);

  return (
    <div className="container">
      <div className="counter-card">
        <h1>React Counter</h1>

        <div className="count">{count}</div>

        <div className="buttons">
          <button className="btn decrement" onClick={decrement}>
            −
          </button>

          <button className="btn reset" onClick={reset}>
            Reset
          </button>

          <button className="btn increment" onClick={increment}>
            +
          </button>
        </div>
      </div>
    </div>
  );
}

export default Counter;