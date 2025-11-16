import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Splash from "./pages/Splash.jsx";
import Home from "./pages/Home.jsx";
import Menu from "./pages/Menu.jsx";
import Quantity from "./pages/Quantity.jsx";
import ThankYou from "./pages/ThankYou.jsx";

const router = createBrowserRouter([
  { path: "/", element: <Splash /> },
  { path: "/home", element: <Home /> },
  { path: "/menu", element: <Menu /> },
  { path: "/quantity", element: <Quantity /> },
  { path: "/thankyou", element: <ThankYou /> },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
