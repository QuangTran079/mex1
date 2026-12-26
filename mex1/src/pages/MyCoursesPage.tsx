import { Link } from "react-router-dom";
import CourseGrid from "../components/course/CourseGrid";
import {
  useAppSelector,
} from "../store/hooks";

function MyCoursesPage() {
  const user = useAppSelector(
    (state) => state.auth.user,
  );

  const courses = useAppSelector(
    (state) => state.courses.items,
  );

  const enrollmentList = useAppSelector((state) =>
    user ? state.learning.byEmail[user.email] : undefined,
  );

  const enrollments = enrollmentList ?? [];

  const myCourses = courses.filter((course) =>
    enrollments.some((item) => item.courseId === course.id),
  );

  const progressByCourseId: Record<number, number> = {};

  enrollments.forEach((item) => {
    progressByCourseId[item.courseId] = item.progress;
  });

  return (
    <section>
      <div className="page-heading">
        <h1>My Courses</h1>
        <p>Manage and continue your enrolled courses.</p>
      </div>

      {myCourses.length === 0 ? (
        <div className="course-empty">
          <h2>Bạn chưa tham gia khóa học nào</h2>

          <p>Chọn một khóa học và bấm Enroll Now để bắt đầu.</p>

          <Link to="/courses" className="button empty-action">
            Browse Courses
          </Link>
        </div>
      ) : (
        <CourseGrid
          courses={myCourses}
          progressByCourseId={progressByCourseId}
        />
      )}
    </section>
  );
}

export default MyCoursesPage;