
import React from "react";
import ReactDOM from "react-dom/client";
import "antd/dist/reset.css";

import App from "./app/App";
import { AppProviders } from "./app/providers/AppProviders";

import "./styles/reset.css";
import "./styles/variables.css";
import "./styles/fonts.css";
import "./styles/global.css";
import "@/styles/theme.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AppProviders>
      <App />
    </AppProviders>
  </React.StrictMode>,
);
