import { Link } from "react-router-dom";

function HomePage() {
  return (
    <section className="page-card">
      <h1>Welcome to EduPro</h1>

      <p>Khám phá các khóa học và bắt đầu hành trình học tập của bạn.</p>

      <Link to="/courses" className="button">
        Browse Courses
      </Link>
    </section>
  );
}

export default HomePage;