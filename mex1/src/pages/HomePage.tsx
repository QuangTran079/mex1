import { Link } from "react-router-dom";
import CourseGrid from "../components/course/CourseGrid";
import { useAppSelector } from "../store/hooks";

function HomePage() {
  const courses = useAppSelector(
    (state) => state.courses.items,
  );

  const featuredCourses = courses.slice(0, 4);

  return (
    <div>
      <section className="home-hero">
        <span className="home-badge">Explore your next skill</span>

        <h1>
          Unlock Your Potential with{" "}
          <span>Expert-Led Courses</span>
        </h1>

        <p>
          Learn coding, design, and technology at your own pace.
          Start your learning journey with EduPro.
        </p>

        <Link to="/courses" className="button">
          Browse Courses →
        </Link>

        <ul className="home-benefits">
          <li>Learn at your own pace</li>
          <li>Explore different topics</li>
          <li>Track your learning progress</li>
        </ul>
      </section>

      <section className="home-featured">
        <div className="home-section-heading">
          <div className="page-heading">
            <h2>Featured Courses</h2>
            <p>Hand-picked courses to get you started.</p>
          </div>

          <Link to="/courses" className="home-view-all">
            View All →
          </Link>
        </div>

        <CourseGrid courses={featuredCourses} />
      </section>

      <section className="home-cta">
        <h2>Ready to start learning?</h2>
        <p>Find a course and take your next step today.</p>

        <Link to="/courses" className="button">
          Explore Courses
        </Link>
      </section>
    </div>
  );
}

export default HomePage;