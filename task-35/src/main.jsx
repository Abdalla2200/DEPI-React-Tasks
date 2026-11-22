import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import ProductDetails from "./components/ProductDetails.jsx";

const router = createBrowserRouter([
  { path: "/", element: <App /> },
  { path: "products/:productId", element: <ProductDetails /> },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
