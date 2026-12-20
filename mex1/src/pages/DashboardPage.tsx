import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { getUserEnrollments } from "../data/enrollments";
import "./DashboardPage.css";

function DashboardPage() {
  const { user } = useAuth();

  const enrollments = user
    ? getUserEnrollments(user.email)
    : [];

  const totalCourses = enrollments.length;

  const completedCourses = enrollments.filter(
    (item) => item.progress === 100,
  ).length;

  const learningCourses = enrollments.filter(
    (item) => item.progress > 0 && item.progress < 100,
  ).length;

  const notStartedCourses = enrollments.filter(
    (item) => item.progress === 0,
  ).length;

  return (
    <section>
      <div className="page-heading">
        <h1>Welcome back, {user?.name}!</h1>
        <p>Here's an overview of your learning journey.</p>
      </div>

      <div className="dashboard-stats">
        <div className="dashboard-stat">
          <h2>Enrolled Courses</h2>
          <p>{totalCourses}</p>
        </div>

        <div className="dashboard-stat">
          <h2>In Progress</h2>
          <p>{learningCourses}</p>
        </div>

        <div className="dashboard-stat">
          <h2>Completed</h2>
          <p>{completedCourses}</p>
        </div>

        <div className="dashboard-stat">
          <h2>Not Started</h2>
          <p>{notStartedCourses}</p>
        </div>
      </div>

      <div className="dashboard-summary">
        <h2>Your Learning</h2>

        {totalCourses === 0 ? (
          <>
            <p>
              Bạn chưa tham gia khóa học nào. Hãy khám phá danh sách
              khóa học để bắt đầu.
            </p>

            <Link to="/courses" className="button">
              Browse Courses
            </Link>
          </>
        ) : (
          <>
            <p>
              Bạn đã hoàn thành {completedCourses} trong tổng số{" "}
              {totalCourses} khóa học đã tham gia.
            </p>

            <Link to="/dashboard/my-courses" className="button">
              View My Courses
            </Link>
          </>
        )}
      </div>
    </section>
  );
}

export default DashboardPage;