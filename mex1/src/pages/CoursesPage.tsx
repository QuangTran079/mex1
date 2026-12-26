import { useState } from "react";
import CourseGrid from "../components/course/CourseGrid";
import { useAppSelector } from "../store/hooks";

function CoursesPage() {
  const courses = useAppSelector(
    (state) => state.courses.items,
  );

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const categories = [
    ...new Set(courses.map((course) => course.category)),
  ];

  const keyword = search.trim().toLowerCase();

  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(keyword) ||
      course.description.toLowerCase().includes(keyword);

    const matchesCategory =
      category === "all" || course.category === category;

    return matchesSearch && matchesCategory;
  });

  function resetFilters() {
    setSearch("");
    setCategory("all");
  }

  return (
    <section>
      <div className="page-heading">
        <h1>Explore Courses</h1>
        <p>Discover new skills and advance your career path.</p>
      </div>

      <div className="course-filters">
        <div className="filter-field">
          <label htmlFor="course-search">Search courses</label>

          <input
            id="course-search"
            type="search"
            placeholder="Search by title or description..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="filter-field">
          <label htmlFor="course-category">Category</label>

          <select
            id="course-category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="all">All Categories</option>

            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          className="button button-outline"
          onClick={resetFilters}
          disabled={search === "" && category === "all"}
        >
          Reset
        </button>
      </div>

      <p className="course-result-count" role="status">
        {filteredCourses.length} courses found
      </p>

      {filteredCourses.length === 0 ? (
        <div className="course-empty">
          <h2>No matching courses</h2>
          <p>Try another keyword or category.</p>
        </div>
      ) : (
        <CourseGrid courses={filteredCourses} />
      )}
    </section>
  );
}

export default CoursesPage;