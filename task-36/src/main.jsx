import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import Products from "./components/Products/Products.jsx";
import ProductDetails from "../src/components/Products/ProductDetails.jsx";
import Cart from "./components/Cart/Cart.jsx";
import Data from "./Data/Data.jsx";

const router = createBrowserRouter([
  { path: "/", element: <Products /> },
  { path: "products/:productId", element: <ProductDetails /> },
  { path: "cart", element: <Cart /> },
]);

createRoot(document.getElementById("root")).render(
  <Data>
    <RouterProvider router={router} />
  </Data>,
);
