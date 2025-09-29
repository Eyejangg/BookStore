import { createBrowserRouter } from "react-router";

import MainLayout from "../layouts/MainLayout.jsx";
import Home from "../pages/Home.jsx";
import NotFound from "../pages/NotFound.jsx";
import ItemList from "../pages/Itemlist.jsx"; // 👈 import Itemlist page
import AddItem from "../pages/AddItem.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/items",
        element: <ItemList />,
      },
      { path: "/add-item", element: <AddItem /> },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default router;
