import { createBrowserRouter } from "react-router";
import { Experimental } from "./pages/Experimental";
import { Notes } from "./pages/Notes";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Experimental,
  },
  {
    path: "/notes",
    Component: Notes,
  },
]);
