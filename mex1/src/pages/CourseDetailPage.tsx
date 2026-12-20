import { Link, useParams } from "react-router-dom";

function CourseDetailPage() {
  const { id } = useParams();

  return (
    <section className="page-card">
      <h1>Course Detail</h1>

      <p>ID khóa học: {id}</p>

      <p>Nội dung chi tiết khóa học sẽ được bổ sung sau.</p>

      <Link to="/courses" className="button">
        Quay lại danh sách
      </Link>
    </section>
  );
}

export default CourseDetailPage;