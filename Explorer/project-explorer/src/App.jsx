
import React, { useState } from "react";
import "./App.css";
import JSXModule from "./components/JSXModule";
import PropsModule from "./components/PropsModule";
import StateModule from "./components/StateModule";
import ListModule from "./components/ListModule";
import FormModule from "./components/FormModule";
import EffectModule from "./components/EffectModule";
import ClassModule from "./components/ClassModule";

export default function App() {
  const [module, setModule] = useState("jsx");

  const render = () => {
    switch (module) {
      case "props": return <PropsModule name="React User" />;
      case "state": return <StateModule />;
      case "list": return <ListModule />;
      case "form": return <FormModule />;
      case "effect": return <EffectModule />;
      case "class": return <ClassModule />;
      default: return <JSXModule />;
    }
  };

  return (
    <div className="container">
      <aside>
        <h2>React Explorer</h2>
        <button onClick={() => setModule("jsx")}>JSX</button>
        <button onClick={() => setModule("props")}>Props</button>
        <button onClick={() => setModule("state")}>State</button>
        <button onClick={() => setModule("list")}>List</button>
        <button onClick={() => setModule("form")}>Form</button>
        <button onClick={() => setModule("effect")}>useEffect</button>
        <button onClick={() => setModule("class")}>Class Component</button>
      </aside>

      <main>{render()}</main>
    </div>
  );
}
