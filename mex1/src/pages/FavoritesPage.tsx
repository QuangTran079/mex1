import CourseGrid from "../components/course/CourseGrid";
import { favoriteCourseIds } from "../data/courses";
import { useAppSelector } from "../store/hooks";

function FavoritesPage() {
  const courses = useAppSelector(
    (state) => state.courses.items,
  );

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