import React from "react";
import ReactDOM from "react-dom/client";
import Header from "./Components/Header";
import Body from "./Components/Body";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Error from "./Components/Error";
import ResturantMenu from "./Components/Resturantmenu";

const AppLayout = () => {
  return (
    <div className="App">
      <Header></Header>
      {/* Outlet lets you show differnt body structure acc to the route ..
       if route is /about the header will be same and body will be about page. nav remain same basically.  */}
      <Outlet></Outlet> 

    </div>
  );
};

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <Error />,
    // create children to let Outlet know how the render of body works---
    children: [
      {
        path: "/",
        element: <Body/>,
      },
      {
        path: "/about",
        element: <About />
      },
      {
        path: "/contact",
        element: <Contact />
      },
      {
        path: "/restaurants/:res-id",
        element : <ResturantMenu/>
      }
      
    ]
  },
  {
    path: "/about",
    element: <About />
  }, {
    path: "/contact",
    element: <Contact />
  }]
)
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={appRouter} />);
