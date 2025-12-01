import { useState } from "react";
import "./FormModule.css";

export default function FormModule() {
  const [input, setInput] = useState("");

  return (
    <div className="form-card">
      <h2>Form Example</h2>

      <input
        className="form-input"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type something..."
      />

      <p className="form-output">You typed: {input}</p>
    </div>
  );
}
