import "./Props.css";

export default function PropsModule({ name }) {
  return (
      <div className="props-card">
        <h2 className="props-title">
         Props Example
        </h2>
        <p className="props-subtitle"> Hello, <span>{name}</span>!</p>
      </div>
  );
}

