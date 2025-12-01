import "./JSXModule.css";

export default function JSXModule() {
  const title = "JSX Example";

  return (
      <div className="jsx-card">
        <h1 className="jsx-title">{title}</h1>
        <p className="jsx-text">
          This is JSX with expressions & elements.
        </p>
      </div>
  );
}
