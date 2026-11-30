import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import PropertiesPage from "./components/Properties/PropertiesPage.jsx";
import PropertiesDetailsPage from "./components/PropertiesDetails/PropertiesDetailsPage.jsx";
import ContactUsPage from "./components/ContactUs/ContactUsPage.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  { path: "properties", element: <PropertiesPage /> },
  { path: "properties-details", element: <PropertiesDetailsPage /> },
  { path: "contact-us", element: <ContactUsPage /> },
]);

createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />,
);
