import { Link } from "react-router-dom";

function CallToActionSection() {
  return (
    <section className="home-cta">
      <h2>Ready to start learning?</h2>

      <p>Explore our courses and take your next step today.</p>

      <Link to="/courses" className="button">
        Explore Courses
      </Link>
    </section>
  );
}

export default CallToActionSection;