import type { Course } from "../../types/course";
import CourseCard from "./CourseCard";
import "./CourseGrid.css";

type CourseGridProps = {
  courses: Course[];
};

function CourseGrid({ courses }: CourseGridProps) {
  if (courses.length === 0) {
    return (
      <div className="course-empty">
        <h2>Chưa có khóa học</h2>
        <p>Các khóa học sẽ xuất hiện tại đây khi có dữ liệu.</p>
      </div>
    );
  }

  return (
    <div className="course-grid">
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
}

export default CourseGrid;