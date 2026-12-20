import { Link, useParams } from "react-router-dom";
import CourseDetail from "../components/course/CourseDetail";
import { useAppSelector } from "../store/hooks";

function CourseDetailPage() {
  const { id } = useParams();

  const courses = useAppSelector(
    (state) => state.courses.items,
  );

  const course = courses.find(
    (item) => String(item.id) === id,
  );

  if (!course) {
    return (
      <section className="page-card">
        <h1>Không tìm thấy khóa học</h1>

        <p>Khóa học bạn muốn xem không tồn tại.</p>

        <Link to="/courses" className="button">
          Quay về danh sách
        </Link>
      </section>
    );
  }

  return <CourseDetail course={course} />;
}

export default CourseDetailPage;