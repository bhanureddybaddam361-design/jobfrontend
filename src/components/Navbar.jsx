import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
function Navbar() {

  const user = JSON.parse(
    localStorage.getItem("user")
  );
  const savedJobs = useSelector(

state=>state.savedJobs

);

  return (

    <nav>

      <h2 className="logo">
        AI Job Portal
      </h2>

      <div className="nav-links">

        <Link to="/">
          Home
        </Link>

        <Link to="/jobs">
          Jobs
        </Link>

        {!user && (
          <>
            <Link to="/register">
              Register
            </Link>

            <Link to="/login">
              Login
            </Link>
          </>
        )}

        {user && (
          <>
            <span className="welcome">
              Welcome,
              {user.name}
            </span>

            <Link to="/logout">
              Logout
            </Link>
          </>
        )}
        <Link to="/saved-jobs">

Saved Jobs ({savedJobs.length})

</Link>

      </div>

    </nav>

  );

}

export default Navbar;