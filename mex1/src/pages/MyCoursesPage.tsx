import { Link } from "react-router-dom";
import CourseGrid from "../components/course/CourseGrid";
import { courses } from "../data/courses";
import { getUserEnrollments } from "../data/enrollments";
import useAuth from "../hooks/useAuth";

function MyCoursesPage() {
  const { user } = useAuth();

  const enrollments = user
    ? getUserEnrollments(user.email)
    : [];

  const enrolledCourseIds = enrollments.map(
    (item) => item.courseId,
  );

  const myCourses = courses.filter((course) =>
    enrolledCourseIds.includes(course.id),
  );

  return (
    <section>
      <div className="page-heading">
        <h1>My Courses</h1>
        <p>Manage and continue your enrolled courses.</p>
      </div>

      {myCourses.length === 0 ? (
        <div className="my-courses-empty">
          <h2>Bạn chưa tham gia khóa học nào</h2>

          <p>Khám phá các khóa học để bắt đầu hành trình học tập.</p>

          <Link to="/courses" className="button">
            Browse Courses
          </Link>
        </div>
      ) : (
        <CourseGrid courses={myCourses} />
      )}
    </section>
  );
}

export default MyCoursesPage;