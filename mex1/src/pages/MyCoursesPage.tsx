import CourseGrid from "../components/course/CourseGrid";
import { courses, enrolledCourseIds } from "../data/courses";

function MyCoursesPage() {
  const myCourses = courses.filter((course) =>
    enrolledCourseIds.includes(course.id),
  );

  return (
    <section>
      <div className="page-heading">
        <h1>My Courses</h1>
        <p>Manage and continue your enrolled courses.</p>
      </div>

      <CourseGrid courses={myCourses} />
    </section>
  );
}

export default MyCoursesPage;