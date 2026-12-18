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
import Categories from "./Components/Categories";
import SubCategories from "./Components/SubCategories";
import Brands from "./Components/Brands";
import BrandDetails from "./Components/BrandDetails";
import Cart from "./Components/Cart";
import Checkout from "./Components/Checkout";
import Orders from "./Components/Orders";
import Wishlist from "./Components/Wishlist";

import { AuthContext } from "./Context/login";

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

      { path: "categories", element: <Categories /> },
      { path: "categories/:id", element: <SubCategories /> },

      { path: "brands", element: <Brands /> },
      { path: "brands/:id", element: <BrandDetails /> },

      {
        element: <ProtectMain />,
        children: [
          { path: "cart", element: <Cart /> },
          { path: "checkout", element: <Checkout /> },
          { path: "wishlist", element: <Wishlist /> },
          { path: "orders", element: <Orders /> },
        ],
      },

      { path: "*", element: <ErrorPage /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
