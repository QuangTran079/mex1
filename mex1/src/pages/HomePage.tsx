import HeroSection from "../components/home/HeroSection";
import StatisticsSection from "../components/home/StatisticsSection";
import FeaturedCoursesSection from "../components/home/FeaturedCoursesSection";
import CallToActionSection from "../components/home/CallToActionSection";
import { useAppSelector } from "../store/hooks";

function HomePage() {
  const courses = useAppSelector(
    (state) => state.courses.items,
  );

  const instructorCount = new Set(
    courses.map((course) => course.instructor),
  ).size;

  const categoryCount = new Set(
    courses.map((course) => course.category),
  ).size;

  return (
    <div>
      <HeroSection />

      <StatisticsSection
        courseCount={courses.length}
        instructorCount={instructorCount}
        categoryCount={categoryCount}
      />

      <FeaturedCoursesSection courses={courses.slice(0, 4)} />

      <CallToActionSection />
    </div>
  );
}

export default HomePage;