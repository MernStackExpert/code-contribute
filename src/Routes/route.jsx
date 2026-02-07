
import { createBrowserRouter } from "react-router";
import Home from "../pages/Home/Home";
import RootLayouts from "../layouts/RootLayouts";
import About from "../pages/About/About";
import Contact from "../pages/Contact/Contact";
import Login from "../pages/Login/Login";
import Services from "../pages/Services/Services";

export const Router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayouts/>,
    children: [
      {
        path: "/",
        element: <Home/>,
      },
      {
        path: "/about",
        element: <About/>,
      },
      {
        path: "/contact",
        element: <Contact/>,
      },
      {
        path: "/services",
        element: <Services/>,
      },
      {
        path: "/login",
        element: <Login/>,
      },
    ]
  }
])