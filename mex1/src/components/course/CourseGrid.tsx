import type { Course } from "../../types/course";
import {
  useAppDispatch,
  useAppSelector,
} from "../../store/hooks";
import { toggleFavorite } from "../../store/slices/favoritesSlice";
import CourseCard from "./CourseCard";
import "./CourseGrid.css";

type CourseGridProps = {
  courses: Course[];
  progressByCourseId?: Record<number, number>;
};

function CourseGrid({
  courses,
  progressByCourseId = {},
}: CourseGridProps) {
  const dispatch = useAppDispatch();

  const favoriteIds = useAppSelector(
    (state) => state.favorites.ids,
  );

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
        <CourseCard
          key={course.id}
          course={course}
          isFavorite={favoriteIds.includes(course.id)}
          progress={progressByCourseId[course.id]}
          onToggleFavorite={() => {
            dispatch(toggleFavorite(course.id));
          }}
        />
      ))}
    </div>
  );
}

export default CourseGrid;