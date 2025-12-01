import { useState } from "react";
import "./State.css";

export default function StateModule() {
  const [count, setCount] = useState(0);

  return (
      <div className="state-card">
        <h2 className="state-title">State Example</h2>

        <p className="state-count">Count: {count}</p>

        <div className="state-buttons">
          <button
            className="state-btn minus"
            onClick={() => setCount(count - 1)}
          >
            -
          </button>
          <button
            className="state-btn plus"
            onClick={() => setCount(count + 1)}
          >
            +
          </button>

        </div>
      </div>
  );
}
