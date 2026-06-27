import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import api from "../services/api";

function JobDetails() {

  const { id } = useParams();

  const [job, setJob] = useState(null);

  useEffect(() => {
    getJob();
  }, []);

  async function getJob() {
    try {
      const response = await api.get(`/jobs/${id}`);
      setJob(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  if (!job) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="details">

      <img
        src={job.image}
        alt={job.title}
      />

      <h1>{job.title}</h1>

      <h2>{job.company}</h2>

      <p>
        <strong>Location :</strong> {job.location}
      </p>

      <p>
        <strong>Salary :</strong> {job.salary}
      </p>

      <p>
        <strong>Experience :</strong> {job.experience}
      </p>

      <p>
        <strong>Job Type :</strong> {job.type}
      </p>

      <h3>Description</h3>

      <p>{job.description}</p>

      <h3>Required Skills</h3>

      <ul>

        {job.skills.map((skill, index) => (
          <li key={index}>
            {skill}
          </li>
        ))}

      </ul>

    </div>
  );
}

export default JobDetails;