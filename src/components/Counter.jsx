import { useState } from "react";

function Counter({ initial = 0, min = 0, max = 10 }) {
  const [count, setCount] = useState(initial);

  return (
    <div className="counter-box">
      <h3>Interactive Counter</h3>
      <p data-testid="counter-value">Count: {count}</p>
      <div className="btn-row">
        <button
          type="button"
          onClick={() => setCount((c) => Math.max(min, c - 1))}
          disabled={count <= min}
          className="btn btn-secondary"
        >
          Decrement
        </button>
        <button
          type="button"
          onClick={() => setCount((c) => Math.min(max, c + 1))}
          disabled={count >= max}
          className="btn btn-primary"
        >
          Increment
        </button>
      </div>
    </div>
  );
}

export default Counter;
