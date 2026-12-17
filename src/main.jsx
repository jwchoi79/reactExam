import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router";

import App from "./App";

import "./styles/variables.css";
import "./styles/icons.css";
import "./styles/common.css";
import "./styles/contents.css";
import "./styles/guide.css";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>

);