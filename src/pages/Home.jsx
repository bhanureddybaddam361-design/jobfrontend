import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="hero">

      <div className="hero-content">

        <h1>Find Your Dream Job</h1>

        <p>
          Search thousands of jobs from top companies and build your career.
        </p>

        <Link className="explore-btn" to="/jobs">
          Explore Jobs
        </Link>

      </div>

    </div>
  );
}

export default Home;