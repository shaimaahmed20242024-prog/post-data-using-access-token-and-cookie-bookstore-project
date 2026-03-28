// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Root from "./Root"
import Login from './Pages/Login/Login';
import SignUp from './Pages/SignUp/SignUp';
import NewPage from './Pages/NewPage/NewPage';
import Profile from './Pages/Profile/Profile';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient()
const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        path: "/",
        Component: Home,
      },
      {
        path: "/about",
        Component: About,
      },
      {
        path: "/login",
        Component: Login,
      },
      {
        path: "/signup",
        Component: SignUp,
      },
      {
        path: "/newpage",
        Component: NewPage,
      },
      {
        path: "/profile",
        Component: Profile,
      },
    ]
  }]);
createRoot(document.getElementById('root')).render(
  <QueryClientProvider client={queryClient}>
    <RouterProvider router={router} />,
  </QueryClientProvider>

)
