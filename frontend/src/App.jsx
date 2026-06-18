import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import OwnerDashboard from "./pages/OwnerDashboard";
import ChangePassword from "./pages/ChangePassword";
import AddUser from "./pages/AddUser";
import AddStore from "./pages/AddStore";
import UserDetails from "./pages/UserDetails";

import ProtectedRoute from "./components/ProtectedRoute";

import AdminUsers from "./pages/AdminUsers";

import AdminStores from "./pages/AdminStores";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route
        path="/change-password"
        element={
          <ProtectedRoute>
            <ChangePassword />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRole="ADMIN">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/user"
        element={
          <ProtectedRoute allowedRole="USER">
            <UserDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/owner"
        element={
          <ProtectedRoute allowedRole="OWNER">
            <OwnerDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/users"
        element={
          <ProtectedRoute allowedRole="ADMIN">
            <AdminUsers />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/user-details/:id"
        element={
          <ProtectedRoute allowedRole="ADMIN">
            <UserDetails />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/add-user"
        element={
          <ProtectedRoute allowedRole="ADMIN">
            <AddUser />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/stores"
        element={
          <ProtectedRoute allowedRole="ADMIN">
            <AdminStores />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/add-store"
        element={
          <ProtectedRoute allowedRole="ADMIN">
            <AddStore />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
