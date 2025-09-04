import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Root from './Component/Root/Root.jsx';
import Home from './Component/Home/Home.jsx';
import Login from './Component/Login/Login.jsx';
import SignUp from './Component/Signup/SignUp.jsx';
import AuthProvider from './Component/AuthProvider/AuthProvider.jsx';
import Orders from './Component/Orders/Orders.jsx';
import PrivateRoutes from './Routes/PrivateRoutes.jsx';
import Profile from './Component/Profile/Profile.jsx';


const router = createBrowserRouter([
  {
    path: "/",
    element: <Root/>,
    children:[
      {
        path:"/",
        element:<Home/>
      },
      {
        path:"/login",
        element:<Login/>
      },
      {
        path:"/signUp",
        element:<SignUp/>
      },
      {
        path:"/orders",
        element:<PrivateRoutes><Orders/></PrivateRoutes>
      },
      {
        path:"/profile",
        element:<PrivateRoutes><Profile/></PrivateRoutes>
      },

    ]
  },
]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
  <AuthProvider>
    <RouterProvider router={router} />
  </AuthProvider>
  </StrictMode>,
)
