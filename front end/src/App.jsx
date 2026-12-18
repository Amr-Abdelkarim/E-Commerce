import { useContext } from "react";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import AuthLayout from "./Layouts/AuthLayout";
import MainLayout from "./Layouts/MainLayout";
import ProtectMain from "./routs/ProtectMain";
import Login from "./Auth/Login";
import Signup from "./Auth/Signup";
import ForgotPassword from "./Auth/ForgotPassword";
import VerifyResetCode from "./Auth/VerifyResetCode";
import ResetPassword from "./Auth/ResetPassword";
import ErrorPage from "./Components/ErrorPage";
import Products from "./Components/Products";
import ProductDetails from "./Components/ProductDetails";
import Cart from "./Components/Cart";
import Wishlist from "./Components/Wishlist";
import Addresses from "./Components/Addresses";

import { AuthContext } from "./Context/login";
import WishlistContextProvider from "./Context/wishlist";

function ProtectAuth({ children }) {
  const { token } = useContext(AuthContext);
  return token ? <Navigate to="/home" replace /> : children;
}

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <ProtectAuth>
        <AuthLayout />
      </ProtectAuth>
    ),
    children: [
      { path: "login", element: <Login /> },
      { path: "signup", element: <Signup /> },
      { path: "forgot-password", element: <ForgotPassword /> },
      { path: "verify-code", element: <VerifyResetCode /> },
      { path: "reset-password", element: <ResetPassword /> },
    ],
  },
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Navigate to="/login" replace /> },

      { path: "products", element: <Products /> },
      { path: "products/:id", element: <ProductDetails /> },

      {
        element: <ProtectMain />,
        children: [
          { path: "home", element: <h1 className="text-2xl font-bold">Home</h1> },
          { path: "cart", element: <Cart /> },
          { path: "wishlist", element: <Wishlist /> },
          { path: "addresses", element: <Addresses /> },
          { path: "orders", element: <h1>My orders</h1> },
        ],
      },

      { path: "*", element: <ErrorPage /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}