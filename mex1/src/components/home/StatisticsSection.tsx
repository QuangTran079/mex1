type StatisticsSectionProps = {
  courseCount: number;
  instructorCount: number;
  categoryCount: number;
};

function StatisticsSection({
  courseCount,
  instructorCount,
  categoryCount,
}: StatisticsSectionProps) {
  return (
    <section className="home-statistics" aria-label="Thống kê nền tảng">
      <div>
        <strong>{courseCount}</strong>
        <span>Available Courses</span>
      </div>

      <div>
        <strong>{instructorCount}</strong>
        <span>Instructors</span>
      </div>

      <div>
        <strong>{categoryCount}</strong>
        <span>Learning Categories</span>
      </div>
    </section>
  );
}

export default StatisticsSection;