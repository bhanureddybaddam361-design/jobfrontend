import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function AddJob() {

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
    skills: ""
  });

  function handleChange(e) {
    setJob({
      ...job,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {

    e.preventDefault();

    const newJob = {
      ...job,
      skills: job.skills.split(",")
    };

    await api.post("/jobs", newJob);

    navigate("/jobs");
  }

  return (

    <div className="form-container">

      <h1>Add New Job</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="title"
          placeholder="Job Title"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="company"
          placeholder="Company"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="location"
          placeholder="Location"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="salary"
          placeholder="Salary"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="experience"
          placeholder="Experience"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="type"
          placeholder="Job Type"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="image"
          placeholder="Image URL"
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Job Description"
          onChange={handleChange}
          required
        ></textarea>

        <input
          type="text"
          name="skills"
          placeholder="React, JavaScript, HTML"
          onChange={handleChange}
          required
        />

        <button className="submit-btn">
          Add Job
        </button>

      </form>

    </div>

  );
}

export default AddJob;