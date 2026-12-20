import CourseGrid from "../components/course/CourseGrid";
import { useAppSelector } from "../store/hooks";

function CoursesPage() {
  const courses = useAppSelector(
    (state) => state.courses.items,
  );

  return (
    <section>
      <div className="page-heading">
        <h1>Explore Courses</h1>
        <p>Discover new skills and advance your career path.</p>
      </div>

      <CourseGrid courses={courses} />
    </section>
  );
}

export default CoursesPage;