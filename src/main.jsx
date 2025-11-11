import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

// Si no existiera el div#root, lo creamos
let rootEl = document.getElementById("root");
// (esto es solo para facilitar la prueba en entornos como CodeSandbox)
if (!rootEl) {
  rootEl = document.createElement("div");
  rootEl.id = "root";
  document.body.appendChild(rootEl);
}

ReactDOM.createRoot(rootEl).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
