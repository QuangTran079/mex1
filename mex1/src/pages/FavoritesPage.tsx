import { Link } from "react-router-dom";
import CourseGrid from "../components/course/CourseGrid";
import { useAppSelector } from "../store/hooks";

function FavoritesPage() {
  const courses = useAppSelector(
    (state) => state.courses.items,
  );

  const favoriteIds = useAppSelector(
    (state) => state.favorites.ids,
  );

  const favoriteCourses = courses.filter((course) =>
    favoriteIds.includes(course.id),
  );

  return (
    <section>
      <div className="page-heading">
        <h1>Favorite Courses</h1>
        <p>Courses you've saved for later.</p>
      </div>

      {favoriteCourses.length === 0 ? (
        <div className="course-empty">
          <h2>No favorites yet</h2>

          <p>Bấm biểu tượng trái tim để lưu khóa học yêu thích.</p>

          <Link to="/courses" className="button empty-action">
            Browse Courses
          </Link>
        </div>
      ) : (
        <CourseGrid courses={favoriteCourses} />
      )}
    </section>
  );
}

export default FavoritesPage;