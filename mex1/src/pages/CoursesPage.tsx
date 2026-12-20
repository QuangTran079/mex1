import { Link } from "react-router-dom";

function CoursesPage() {
  return (
    <section className="page-card">
      <h1>Explore Courses</h1>

      <p>Danh sách khóa học sẽ được hiển thị tại đây.</p>

      <Link to="/courses/1" className="button">
        Xem khóa học mẫu
      </Link>
    </section>
  );
}

export default CoursesPage;