import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import Data from "./Data/Data.jsx";
import PropertiesPage from "./components/Properties/PropertiesPage.jsx";
import PropertiesDetailsPage from "./components/PropertiesDetails/PropertiesDetailsPage.jsx";
import ContactUsPage from "./components/ContactUs/ContactUsPage.jsx";
import Products from "./Products/Products.jsx";
import ProductDetails from "./Products/ProductDetails.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  { path: "properties", element: <PropertiesPage /> },
  { path: "properties-details", element: <PropertiesDetailsPage /> },
  { path: "contact-us", element: <ContactUsPage /> },
  { path: "products", element: <Products /> },
  { path: "products/:productId", element: <ProductDetails /> },
]);

createRoot(document.getElementById("root")).render(
  <Data>
    <RouterProvider router={router} />
  </Data>,
);
