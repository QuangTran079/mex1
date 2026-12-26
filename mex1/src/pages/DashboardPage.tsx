import { Link } from "react-router-dom";
import {
  useAppSelector,
} from "../store/hooks";

function DashboardPage() {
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

  const completedCount = enrollments.filter(
    (item) => item.progress === 100,
  ).length;

  const learningCount = enrollments.filter(
    (item) => item.progress > 0 && item.progress < 100,
  ).length;

  const notStartedCount = enrollments.filter(
    (item) => item.progress === 0,
  ).length;

  const continuingCourses = courses
    .filter((course) =>
      enrollments.some(
        (item) =>
          item.courseId === course.id &&
          item.progress < 100,
      ),
    )
    .slice(0, 2);

  const recommendedCourses = courses
    .filter(
      (course) =>
        !enrollments.some(
          (item) => item.courseId === course.id,
        ),
    )
    .slice(0, 2);

  return (
    <section>
      <div className="page-heading">
        <h1>Welcome back, {user?.name}!</h1>
        <p>Here's what's happening with your learning journey.</p>
      </div>

      <div className="overview-stats">
        <div>
          <span>Enrolled Courses</span>
          <strong>{enrollments.length}</strong>
        </div>

        <div>
          <span>In Progress</span>
          <strong>{learningCount}</strong>
        </div>

        <div>
          <span>Completed</span>
          <strong>{completedCount}</strong>
        </div>

        <div>
          <span>Not Started</span>
          <strong>{notStartedCount}</strong>
        </div>
      </div>

      <div className="overview-columns">
        <section className="overview-panel">
          <div className="section-heading">
            <h2>Continue Learning</h2>

            <Link
              to="/dashboard/my-courses"
              className="text-link"
            >
              View All
            </Link>
          </div>

          {continuingCourses.length === 0 ? (
            <p className="muted">
              Chưa có khóa học đang học. Hãy chọn một khóa học mới.
            </p>
          ) : (
            continuingCourses.map((course) => {
              const progress =
                enrollments.find(
                  (item) => item.courseId === course.id,
                )?.progress ?? 0;

              return (
                <Link
                  key={course.id}
                  to={`/courses/${course.id}`}
                  className="continue-course"
                >
                  <img src={course.image} alt="" />

                  <div>
                    <h3>{course.title}</h3>

                    <p>{progress}% complete</p>

                    <progress
                      value={progress}
                      max={100}
                      aria-label={`Tiến độ ${course.title}`}
                    />
                  </div>
                </Link>
              );
            })
          )}
        </section>

        <section className="overview-panel">
          <div className="section-heading">
            <h2>Recommended for You</h2>

            <Link to="/courses" className="text-link">
              Browse
            </Link>
          </div>

          {recommendedCourses.length === 0 ? (
            <p className="muted">
              Bạn đã tham gia tất cả khóa học hiện có.
            </p>
          ) : (
            recommendedCourses.map((course) => (
              <div
                key={course.id}
                className="recommended-course"
              >
                <h3>{course.title}</h3>

                <p>{course.description}</p>

                <Link
                  to={`/courses/${course.id}`}
                  className="button"
                >
                  View Course
                </Link>
              </div>
            ))
          )}
        </section>
      </div>
    </section>
  );
}

export default DashboardPage;