import { ViewTransition } from "react";
import { Route, createBrowserRouter, createRoutesFromElements, RouterProvider } from "react-router-dom";
import AuthProvider from "./auth/AuthProvider";
import { GuestOnly, RequireAdmin, RequireUser } from "./auth/Guards";
import RootLayout from "./Layout/RootLayout";
import Index from "./Pages/Index";
import Signup from "./Pages/Signup";
import Login from "./Pages/Login";
import Contact from "./Pages/Contact";
import ForgotPassword from "./Pages/ForgotPassword";
import ResetPassword from "./Pages/ResetPassword";
import Dashboard from "./Pages/Dashboard";
import Admin from "./Pages/Admin";
import AddExpense from "./Pages/dashboard/AddExpense";
import Entries from "./Pages/dashboard/Entries";
import Budget from "./Pages/dashboard/Budget";
import FeedbackProvider from "./feedback/FeedbackProvider";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<RootLayout />}>
      <Route element={<GuestOnly />}>
        <Route index element={<Index />} />
        <Route path="signup" element={<Signup />} />
        <Route path="login" element={<Login />} />
      </Route>
      <Route path="contact" element={<Contact />} />
      <Route path="forgot-password" element={<ForgotPassword />} />
      <Route path="reset-password" element={<ResetPassword />} />
      <Route element={<RequireUser />}>
        <Route path="dashboard" element={<Dashboard />}>
          <Route index element={<AddExpense />} />
          <Route path="entries" element={<Entries />} />
          <Route path="budget" element={<Budget />} />
        </Route>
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
      <FeedbackProvider>
        <ViewTransition exit="auto">
          <RouterProvider router={router} />
        </ViewTransition>
      </FeedbackProvider>
    </AuthProvider>
  );
}
