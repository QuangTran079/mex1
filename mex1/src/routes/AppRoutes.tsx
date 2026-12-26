import { Route, Routes } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import PrivateRoute from "./PrivateRoute";
import CoursesLoader from "../components/common/CoursesLoader";

import HomePage from "../pages/HomePage";
import CoursesPage from "../pages/CoursesPage";
import CourseDetailPage from "../pages/CourseDetailPage";
import FavoritesPage from "../pages/FavoritesPage";
import LoginPage from "../pages/LoginPage";
import DashboardPage from "../pages/DashboardPage";
import MyCoursesPage from "../pages/MyCoursesPage";
import SettingsPage from "../pages/SettingsPage";
import NotFoundPage from "../pages/NotFoundPage";

function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="login" element={<LoginPage />} />

        <Route element={<CoursesLoader />}>
          <Route index element={<HomePage />} />

          <Route path="courses" element={<CoursesPage />} />

          <Route
            path="courses/:id"
            element={<CourseDetailPage />}
          />

          <Route
            path="favorites"
            element={<FavoritesPage />}
          />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>

      <Route element={<PrivateRoute />}>
        <Route path="dashboard" element={<DashboardLayout />}>
          <Route element={<CoursesLoader />}>
            <Route index element={<DashboardPage />} />

            <Route
              path="my-courses"
              element={<MyCoursesPage />}
            />
          </Route>

          <Route path="settings" element={<SettingsPage />} />

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default AppRoutes;