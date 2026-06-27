import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function EditJob() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [job, setJob] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    experience: "",
    type: "",
    image: "",
    description: "",
    skills: []
  });

  useEffect(() => {
    getJob();
  }, []);

  async function getJob() {
    const response = await api.get(`/jobs/${id}`);

    setJob({
      ...response.data,
      skills: response.data.skills.join(",")
    });
  }

  function handleChange(e) {
    setJob({
      ...job,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {

    e.preventDefault();

    await api.put(`/jobs/${id}`, {
      ...job,
      skills: job.skills.split(",")
    });

    navigate("/jobs");
  }

  return (
    <div className="form-container">

      <h1>Edit Job</h1>

      <form onSubmit={handleSubmit}>

        <input
          name="title"
          value={job.title}
          onChange={handleChange}
        />

        <input
          name="company"
          value={job.company}
          onChange={handleChange}
        />

        <input
          name="location"
          value={job.location}
          onChange={handleChange}
        />

        <input
          name="salary"
          value={job.salary}
          onChange={handleChange}
        />

        <input
          name="experience"
          value={job.experience}
          onChange={handleChange}
        />

        <input
          name="type"
          value={job.type}
          onChange={handleChange}
        />

        <input
          name="image"
          value={job.image}
          onChange={handleChange}
        />

        <textarea
          name="description"
          value={job.description}
          onChange={handleChange}
        />

        <input
          name="skills"
          value={job.skills}
          onChange={handleChange}
        />

        <button className="submit-btn">
          Update Job
        </button>

      </form>

    </div>
  );
}

export default EditJob;