import { Link, useNavigate, useParams } from "react-router-dom";
import CourseDetail from "../components/course/CourseDetail";
import { getCourseDetails } from "../data/courseDetails";
import {
  useAppDispatch,
  useAppSelector,
} from "../store/hooks";
import { toggleFavorite } from "../store/slices/favoritesSlice";
import { enrollCourse } from "../store/slices/learningSlice";

function CourseDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const courses = useAppSelector(
    (state) => state.courses.items,
  );

  const user = useAppSelector(
    (state) => state.auth.user,
  );

  const favoriteIds = useAppSelector(
    (state) => state.favorites.ids,
  );

  const enrollmentList = useAppSelector((state) =>
    user ? state.learning.byEmail[user.email] : undefined,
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

  const courseId = course.id;

  const isEnrolled =
    enrollmentList?.some(
      (item) => item.courseId === courseId,
    ) ?? false;

  function handleEnroll() {
    if (!user) {
      navigate("/login");
      return;
    }

    dispatch(
      enrollCourse({
        email: user.email,
        courseId,
      }),
    );
  }

  return (
    <CourseDetail
      course={course}
      details={getCourseDetails(course)}
      isFavorite={favoriteIds.includes(courseId)}
      isEnrolled={isEnrolled}
      isLoggedIn={user !== null}
      onToggleFavorite={() => {
        dispatch(toggleFavorite(courseId));
      }}
      onEnroll={handleEnroll}
    />
  );
}

export default CourseDetailPage;