import React from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

function App() {
  return (
    <main className="page">
      <section className="content" aria-label="Coming soon">
        <h1 className="title">ibratlektes.com</h1>
        <p className="subtitle">soon..</p>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
