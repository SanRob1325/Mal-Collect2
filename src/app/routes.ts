import { createBrowserRouter, Navigate } from "react-router-dom";
import { MainLayout } from "./layouts/MainLayout";
import { RootLayout } from "./layouts/RootLayout";
import { Home } from "./pages/Home";
import { Products } from "./pages/Products";
import { ProductDetail } from "./pages/ProductDetail";
import { Checkout } from "./pages/Checkout";
import { NotFound } from "./pages/NotFound";
import { Login } from "./pages/Login";
import { StoreDashboard } from "./pages/StoreDashboard";
import { DeveloperDashboard } from "./pages/DeveloperDashboard";
import { CustomerProfile } from "./pages/CustomerProfile";
import { ProtectedDashboard } from "./pages/ProtectedDashboard";
import { ProtectedAdmin } from "./pages/ProtectedAdmin";
import { Diagnostic } from "./pages/Diagnostic";
import { Favorites } from "./pages/Favorites";
import { Promotions } from "./pages/Promotions";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        path: "diagnostic",
        Component: Diagnostic,
      },
      {
        path: "login",
        Component: Login,
      },
      {
        path: "admin",
        Component: ProtectedAdmin,
      },
      {
        path: "dashboard",
        Component: ProtectedDashboard,
      },
      {
        path: "/",
        Component: MainLayout,
        children: [
          { index: true, Component: Home },
          { path: "products", Component: Products },
          { path: "products/:id", Component: ProductDetail },
          { path: "checkout", Component: Checkout },
          { path: "profile", Component: CustomerProfile },
          { path: "favorites", Component: Favorites },
          { path: "promotions", Component: Promotions },
          { path: "*", Component: NotFound },
        ],
      },
    ],
  },
]);