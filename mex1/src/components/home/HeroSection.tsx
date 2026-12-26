import { Link } from "react-router-dom";

function HeroSection() {
  return (
    <section className="home-hero">
      <span className="home-badge">New courses available</span>

      <h1>
        Unlock Your Potential with{" "}
        <span>Expert-Led Courses</span>
      </h1>

      <p>
        Master new skills in coding, design, and technology.
        Find a course and start your learning journey today.
      </p>

      <div className="hero-actions">
        <Link to="/courses" className="button">
          Browse Courses →
        </Link>

        <Link to="/login" className="button button-outline">
          Get Started
        </Link>
      </div>

      <ul className="home-benefits">
        <li>✓ Learn at your own pace</li>
        <li>✓ Explore practical topics</li>
        <li>✓ Track your progress</li>
      </ul>
    </section>
  );
}

export default HeroSection;