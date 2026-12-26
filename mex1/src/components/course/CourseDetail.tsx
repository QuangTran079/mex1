import { Link } from "react-router-dom";
import type { Course } from "../../types/course";
import type { CourseDetails } from "../../data/courseDetails";

type CourseDetailProps = {
  course: Course;
  details: CourseDetails;
  isFavorite: boolean;
  isEnrolled: boolean;
  isLoggedIn: boolean;
  onToggleFavorite: () => void;
  onEnroll: () => void;
};

function CourseDetail({
  course,
  details,
  isFavorite,
  isEnrolled,
  isLoggedIn,
  onToggleFavorite,
  onEnroll,
}: CourseDetailProps) {
  return (
    <article className="detail-page">
      <Link to="/courses" className="detail-back">
        ← Back to Courses
      </Link>

      <header className="detail-hero">
        <div className="detail-badges">
          <span>{course.category}</span>
          <span>Published</span>
        </div>

        <h1>{course.title}</h1>
        <p>{course.description}</p>

        <div className="detail-meta">
          <span>{course.instructor}</span>
          <span>{course.lessons} Lessons</span>
          <span>{course.level}</span>
        </div>
      </header>

      <div className="detail-layout">
        <div className="detail-information">
          <section>
            <h2>About This Course</h2>
            <p>{details.about}</p>
          </section>

          <section>
            <h2>What You'll Learn</h2>

            <ul className="detail-outcomes">
              {details.outcomes.map((outcome) => (
                <li key={outcome}>
                  <span aria-hidden="true">✓</span>
                  {outcome}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2>Course Content</h2>

            <p className="muted">
              Đề cương mẫu gồm {details.modules.length} phần.
            </p>

            <ol className="detail-modules">
              {details.modules.map((module) => (
                <li key={module.id}>
                  <span>
                    Module {module.id}: {module.title}
                  </span>

                  <small>{module.duration}</small>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <aside className="detail-purchase">
          <img src={course.image} alt={course.title} />

          <div className="detail-price-row">
            <strong>${course.price}</strong>

            <button
              type="button"
              className="detail-favorite"
              onClick={onToggleFavorite}
              aria-pressed={isFavorite}
              aria-label={
                isFavorite
                  ? "Bỏ yêu thích khóa học"
                  : "Yêu thích khóa học"
              }
            >
              {isFavorite ? "♥" : "♡"}
            </button>
          </div>

          <button
            type="button"
            className="button detail-enroll"
            onClick={onEnroll}
            disabled={isEnrolled}
          >
            {isEnrolled
              ? "Already Enrolled"
              : isLoggedIn
                ? "Enroll Now"
                : "Sign in to Enroll"}
          </button>

          {isEnrolled && (
            <Link
              to="/dashboard/my-courses"
              className="button button-outline detail-my-courses"
            >
              View My Courses
            </Link>
          )}

          <p className="detail-demo-note">
            Đăng ký mô phỏng, không phát sinh thanh toán.
          </p>
        </aside>
      </div>
    </article>
  );
}

export default CourseDetail;