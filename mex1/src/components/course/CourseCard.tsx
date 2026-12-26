import { Link } from "react-router-dom";
import type { Course } from "../../types/course";
import "./CourseCard.css";

type CourseCardProps = {
  course: Course;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  progress?: number;
};

function CourseCard({
  course,
  isFavorite,
  onToggleFavorite,
  progress,
}: CourseCardProps) {
  return (
    <article className="course-card">
      <div className="course-card-cover">
        <Link
          to={`/courses/${course.id}`}
          className="course-card-image-link"
          aria-label={`Xem khóa học ${course.title}`}
        >
          <img
            src={course.image}
            alt={course.title}
            className="course-card-image"
            loading="lazy"
          />

          <span className="course-card-category">
            {course.category}
          </span>
        </Link>

        <button
          type="button"
          className={
            isFavorite
              ? "favorite-button is-favorite"
              : "favorite-button"
          }
          onClick={onToggleFavorite}
          aria-pressed={isFavorite}
          aria-label={
            isFavorite
              ? `Bỏ yêu thích ${course.title}`
              : `Yêu thích ${course.title}`
          }
        >
          {isFavorite ? "♥" : "♡"}
        </button>
      </div>

      <div className="course-card-body">
        <h2 className="course-card-title">
          <Link to={`/courses/${course.id}`}>
            {course.title}
          </Link>
        </h2>

        <p className="course-card-description">
          {course.description}
        </p>

        <div className="course-card-meta">
          <span>{course.lessons} Lessons</span>
          <span>{course.level}</span>
        </div>

        <p className="course-card-tag">{course.category}</p>

        {progress !== undefined && (
          <div className="learning-progress">
            <div className="progress-label">
              <span>
                {progress === 100 ? "Completed" : "Progress"}
              </span>

              <strong>{progress}%</strong>
            </div>

            <progress
              value={progress}
              max={100}
              aria-label={`Tiến độ khóa học ${course.title}`}
            />
          </div>
        )}

        <div className="course-card-footer">
          <div className="course-card-instructor">
            <span className="course-card-avatar" aria-hidden="true">
              {course.instructor.charAt(0)}
            </span>

            <span>{course.instructor}</span>
          </div>

          <strong className="course-card-price">
            ${course.price}
          </strong>
        </div>
      </div>
    </article>
  );
}

export default CourseCard;