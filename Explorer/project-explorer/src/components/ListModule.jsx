import { useState } from "react";
import "./ListModule.css";

export default function ListModule() {
  const [items, setItems] = useState(["React", "JSX", "State"]);
  const [text, setText] = useState("");

  const addItem = () => {
    if (text.trim() === "") return;
    setItems([...items, text]);
    setText("");
  };

  return (
      <div className="list-card">
        <h2 className="list-title">List Rendering</h2>

        <div className="input-group">
          <input
            className="list-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter item..."
          />
          <button className="list-btn" onClick={addItem}>
            Add
          </button>
        </div>

        <ul className="list-items">
          {items.map((v, i) => (
            <li key={i} className="list-item">
              {v}
            </li>
          ))}
        </ul>
      </div>
  );
}

