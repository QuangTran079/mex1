import { Link } from "react-router-dom";
import type { Course } from "../../types/course";
import CourseGrid from "../course/CourseGrid";

type FeaturedCoursesSectionProps = {
  courses: Course[];
};

function FeaturedCoursesSection({
  courses,
}: FeaturedCoursesSectionProps) {
  return (
    <section className="home-featured">
      <div className="section-heading">
        <div>
          <h2>Featured Courses</h2>
          <p>Hand-picked courses to get you started.</p>
        </div>

        <Link to="/courses" className="text-link">
          View All →
        </Link>
      </div>

      <CourseGrid courses={courses} />
    </section>
  );
}

export default FeaturedCoursesSection;