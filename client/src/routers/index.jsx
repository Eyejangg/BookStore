import { createBrowserRouter } from "react-router";

import MainLayout from "../layouts/MainLayout.jsx";
import Book from "../pages/Book.jsx";
import NotFound from "../pages/NotFound.jsx";
import Comics from "../pages/Comics.jsx";
import Journals from "../pages/Journals.jsx";
import AddBooks from "../pages/AddBooks.jsx";
import Update from "../pages/Update.jsx";
import AddJournals from "../pages/AddJournals.jsx";
import UpdateJournal from "../pages/UpdateJournal.jsx";
import AddComics from "../pages/AddComics.jsx";
import UpdateComic from "../pages/UpdateComic.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <Book />,
      },
      {
        path: "/comics",
        element: <Comics />,
      },
      {
        path: "/journals",
        element: <Journals />,
      },
      {
        path: "/add-book",
        element: <AddBooks />,
      },
      {
        path: "/add-journal",
        element: <AddJournals />
      },
      {
        path: "/add-comic",
        element: <AddComics />
      },
      {
        path: "/update/:id",
        element: <Update />,
      },
      {
        path: "/update-journal/:id",
        element: <UpdateJournal />,
      },
      {
        path: "/update-comic/:id",
        element: <UpdateComic />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default router;