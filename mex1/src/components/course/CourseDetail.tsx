import { Link } from "react-router-dom";
import type { Course } from "../../types/course";
import "./CourseDetail.css";

type CourseDetailProps = {
  course: Course;
};

function CourseDetail({ course }: CourseDetailProps) {
  return (
    <article className="course-detail">
      <Link to="/courses" className="course-detail-back">
        ← Back to Courses
      </Link>

      <header className="course-detail-header">
        <span className="course-detail-category">
          {course.category}
        </span>

        <h1>{course.title}</h1>

        <p className="course-detail-description">
          {course.description}
        </p>

        <div className="course-detail-meta">
          <span>Instructor: {course.instructor}</span>
          <span>{course.lessons} Lessons</span>
          <span>{course.level}</span>
        </div>
      </header>

      <div className="course-detail-content">
        <section className="course-detail-about">
          <h2>About This Course</h2>

          <p>{course.description}</p>

          <h2>Course Information</h2>

          <dl className="course-detail-info">
            <div>
              <dt>Category</dt>
              <dd>{course.category}</dd>
            </div>

            <div>
              <dt>Instructor</dt>
              <dd>{course.instructor}</dd>
            </div>

            <div>
              <dt>Lessons</dt>
              <dd>{course.lessons}</dd>
            </div>

            <div>
              <dt>Level</dt>
              <dd>{course.level}</dd>
            </div>
          </dl>
        </section>

        <aside className="course-detail-summary">
          <img
            src={course.image}
            alt={course.title}
            className="course-detail-image"
          />

          <p className="course-detail-price">${course.price}</p>

          <p className="course-detail-summary-text">
            {course.lessons} lessons · {course.level}
          </p>

          <Link to="/courses" className="button">
            Browse More Courses
          </Link>
        </aside>
      </div>
    </article>
  );
}

export default CourseDetail;