import React, { lazy, Suspense, useEffect } from "react";
import ReactDOM from "react-dom/client";
import Header from "./Components/Header";
import Body from "./Components/Body";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Error from "./Components/Error";
import ResturantMenu from "./Components/ResturantMenu";
import { useState } from "react";
import UserContext from "../utils/UserContext";
import { Provider } from "react-redux";
import AppStore from "../utils/AppStore";
import Cart from "./Components/Cart";
 
const Groceries = lazy(() => {
  return import("./Components/Groceries")
})
const AppLayout = () => {

  const [userName, setUserName] = useState();

  useEffect(() => {
    // make an api call and check auntentication and reieve data 
    const data = {
      name: "Amandeep",
    }
    setUserName(data.name);
  }, []);

  //  context provider is used to tell our app, (whole App) / [whatever is wrapped inside context.provider] that user is changed--> so that in our whole app the new valie is updated 
  // i Can use Context.Provider for a portion also, Also i can change another value to some portion like in Header i can use another value
  return (
    <Provider store={AppStore}>
    <UserContext.Provider value={{ loggedInUser: userName , setUserName}}>
      <div className="App">
        <Header></Header>
        {/* Outlet lets you show differnt body structure acc to the route ..
       if route is /about the header will be same and body will be about page. nav remain same basically.  */}
        <Outlet></Outlet>

      </div>
    </UserContext.Provider>
    </Provider>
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
        element: <Body />,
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
        path: "/restaurants/:resId",
        element: <ResturantMenu />
      },
      {
        path: "/groceries",
        element: <Suspense fallback={<h1>loading ......</h1>}><Groceries /></Suspense>
      },
       {
        path: "/cart",
        element: <Cart />
      },
    ]
  },]
)
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={appRouter} />);
