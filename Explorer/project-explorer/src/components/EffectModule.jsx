import { useEffect, useState } from "react";
import "./EffectModule.css";

export default function EffectModule() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("Component Mounted ✔");

  useEffect(() => {
    setMessage(`Count updated → ${count}`);
  }, [count]);

  return (
    <div className="effect-card">
      <h2>useEffect Demo</h2>

      <p className="msg">{message}</p>

      <div className="effect-buttons">
        <button className="effect-btn" onClick={() => setCount(count - 1)}>
          Decrease
        </button>

        <button className="effect-btn" onClick={() => setCount(count + 1)}>
          Increase
        </button>
      </div>
    </div>
  );
}
