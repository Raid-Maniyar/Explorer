import React from "react";
import "./ClassModule.css";

class ClassModule extends React.Component {
  constructor() {
    super();
    this.state = { value: 0 };
  }

  render() {
    return (
      <div className="class-module">
        <h2>Class Component Example</h2>
        <p>Value : {this.state.value}</p>

        <button onClick={() => this.setState({ value: this.state.value - 1 })}>
          Descrease
        </button>
        <button onClick={() => this.setState({ value: this.state.value + 1 })}>
          Increase
        </button>
      </div>
    );
  }
}

export default ClassModule;


