import React from "react";
import { createRoot } from "react-dom/client";
import StorePreview from "./StorePreview.jsx";
import "./preview.css";

createRoot(document.getElementById("store-preview-root"))
  .render(<React.StrictMode><StorePreview /></React.StrictMode>);
