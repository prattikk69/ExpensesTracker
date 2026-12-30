import { ViewTransition } from "react";
import { Route, createBrowserRouter, createRoutesFromElements, RouterProvider } from "react-router-dom";
import AuthProvider from "./auth/AuthProvider";
import { GuestOnly, RequireAdmin, RequireUser } from "./auth/Guards";
import RootLayout from "./Layout/RootLayout";
import Index from "./Pages/Index";
import Signup from "./Pages/Signup";
import Login from "./Pages/Login";
import Contact from "./Pages/Contact";
import Dashboard from "./Pages/Dashboard";
import Admin from "./Pages/Admin";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<RootLayout />}>
      <Route element={<GuestOnly />}>
        <Route index element={<Index />} />
        <Route path="signup" element={<Signup />} />
        <Route path="login" element={<Login />} />
      </Route>
      <Route path="contact" element={<Contact />} />
      <Route element={<RequireUser />}>
        <Route path="dashboard" element={<Dashboard />} />
      </Route>
      <Route element={<RequireAdmin />}>
        <Route path="admin" element={<Admin />} />
      </Route>
    </Route>,
  ),
);

export default function App() {
  return (
    <AuthProvider>
      <ViewTransition exit="auto">
        <RouterProvider router={router} />
      </ViewTransition>
    </AuthProvider>
  );
}
