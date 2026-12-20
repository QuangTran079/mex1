import { useEffect } from "react";
import { Outlet } from "react-router-dom";

import {
  useAppDispatch,
  useAppSelector,
} from "../../store/hooks";

import { loadCourses } from "../../store/slices/coursesSlice";
import "./CoursesLoader.css";

function CoursesLoader() {
  const dispatch = useAppDispatch();

  const status = useAppSelector(
    (state) => state.courses.status,
  );

  const error = useAppSelector(
    (state) => state.courses.error,
  );

  const courseCount = useAppSelector(
    (state) => state.courses.items.length,
  );

  useEffect(() => {
    dispatch(loadCourses());
  }, [dispatch]);

  if (status === "idle" || status === "loading") {
    return (
      <div className="course-data-state" role="status">
        <p>Đang tải khóa học...</p>
      </div>
    );
  }

  if (status === "failed") {
    return (
      <div className="course-data-state">
        <h2>Không thể tải dữ liệu</h2>

        <p role="alert">{error}</p>

        <button
          type="button"
          className="button"
          onClick={() => {
            dispatch(loadCourses());
          }}
        >
          Thử lại
        </button>
      </div>
    );
  }

  if (courseCount === 0) {
    return (
      <div className="course-data-state">
        <h2>Chưa có khóa học</h2>
        <p>Danh sách khóa học hiện đang trống.</p>
      </div>
    );
  }

  return <Outlet />;
}

export default CoursesLoader;