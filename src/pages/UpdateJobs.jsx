import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import JobCard from "../components/JobCard";

function Jobs() {

  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    getJobs();
  }, []);

  async function getJobs() {

    try {

      const response = await api.get("/jobs");

      setJobs(response.data);

    } catch (error) {
      console.log(error);
    }

  }

  async function deleteJob(id) {

    await api.delete(`/jobs/${id}`);

    setJobs(
      jobs.filter(job => job.id !== id)
    );

  }

  return (

    <>

      <h1 className="page-title">
        Latest Job Openings
      </h1>

      <Link
        className="add-btn"
        to="/add-job"
      >
        Add Job
      </Link>

      <div className="jobs-grid">

        {jobs.map(job => (

          <JobCard

            key={job.id}

            job={job}

            onDelete={deleteJob}

          />

        ))}

      </div>

    </>

  );
}

export default Jobs;