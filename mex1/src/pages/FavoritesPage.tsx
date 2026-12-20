import CourseGrid from "../components/course/CourseGrid";
import { courses, favoriteCourseIds } from "../data/courses";

function FavoritesPage() {
  const favoriteCourses = courses.filter((course) =>
    favoriteCourseIds.includes(course.id),
  );

  return (
    <section>
      <div className="page-heading">
        <h1>Favorite Courses</h1>
        <p>Courses you've saved for later.</p>
      </div>

      <CourseGrid courses={favoriteCourses} />
    </section>
  );
}

export default FavoritesPage;