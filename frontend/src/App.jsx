import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home/Home";
import Login from "./pages/Auth/Login";
import Signup from "./pages/Auth/Signup";
import ProtectedRoute from "./shared/auth/ProtectedRoute";
import UserLayout from "./user/layout/UserLayout";
import UserDashboardPage from "./user/pages/UserDashboardPage";
import UserBooksPage from "./user/pages/UserBooksPage";
import UserEditProfilePage from "./user/pages/UserEditProfilePage";
import AdminLayout from "./admin/layout/AdminLayout";
import AdminDashboardPage from "./admin/pages/AdminDashboardPage";
import AdminBooksPage from "./admin/pages/AdminBooksPage";
import AdminUsersPage from "./admin/pages/AdminUsersPage";
import AdminFinesPage from "./admin/pages/AdminFinesPage";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route element={<ProtectedRoute allowedRole="user" />}>
        <Route path="/user" element={<UserLayout />}>
          <Route index element={<Navigate to="/user/dashboard" replace />} />
          <Route path="dashboard" element={<UserDashboardPage />} />
          <Route path="books" element={<UserBooksPage />} />
          <Route path="profile" element={<UserEditProfilePage />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowedRole="admin" />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboardPage />} />
          <Route path="books" element={<AdminBooksPage />} />
          <Route path="users" element={<AdminUsersPage />} />
          <Route path="fines" element={<AdminFinesPage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;
