import {
  createBrowserRouter,
} from "react-router-dom"
import RootLayout from "../layouts/RootLayout";
import Home from "../Pages/Home/Home";

export const router = createBrowserRouter([
  {
    path: "/",
    component: RootLayout,
    children: [
        { index: true, Component: Home },
    ]
  },
]);