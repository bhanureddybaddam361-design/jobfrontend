import { useEffect, useState } from "react";

import api from "../services/api";

import JobCard from "../components/JobCard";
import { Link } from "react-router-dom";
function Jobs() {

  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [company,setCompany]=useState("All");
  const [location,setLocation]=useState("All");
  const [jobType,setJobType]=useState("All");
  const [sort,setSort]=useState("");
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
  try {
    await api.delete(`/jobs/${id}`);

    setJobs((prevJobs) =>
      prevJobs.filter((job) => job.id !== id)
    );
  } catch (error) {
    console.log(error);
  }
}
  const filteredJobs = jobs.filter(job=>{

const searchMatch=

job.title

.toLowerCase()

.includes(

search.toLowerCase()

);

const companyMatch=

company==="All"

||

job.company===company;

const locationMatch=

location==="All"

||

job.location===location;

const typeMatch=

jobType==="All"

||

job.type===jobType;

return(

searchMatch &&

companyMatch &&

locationMatch &&

typeMatch

);

});
let finalJobs=[...filteredJobs];

if(sort==="high"){

finalJobs.sort(

(a,b)=>

parseInt(b.salary)-parseInt(a.salary)

);

}

if(sort==="low"){

finalJobs.sort(

(a,b)=>

parseInt(a.salary)-parseInt(b.salary)

);

}
  return (
    <>

      <h1 className="page-title">
        Latest Job Openings
      </h1>
      <Link className="add-btn" to="/add-job">
  Add Job
</Link>
<div className="contain">
<input
  className="search-input"
  type="text"
  placeholder="Search Jobs..."
  value={search}
  onChange={(e)=>setSearch(e.target.value)}
/>

<select

value={company}

onChange={(e)=>setCompany(e.target.value)}

>

<option>All</option>

<option>Google</option>

<option>Microsoft</option>

<option>Amazon</option>

</select>
<select

value={location}

onChange={(e)=>setLocation(e.target.value)}

>

<option>All</option>

<option>Hyderabad</option>

<option>Bangalore</option>

<option>Chennai</option>

</select>
<select

value={jobType}

onChange={(e)=>setJobType(e.target.value)}

>

<option>All</option>

<option>Full Time</option>

<option>Internship</option>

<option>Remote</option>

</select>
<select

value={sort}

onChange={(e)=>setSort(e.target.value)}

>

<option value="">Sort Salary</option>

<option value="high">

High To Low

</option>

<option value="low">

Low To High

</option>

</select>
</div>

      <div className="jobs-grid">

        {
finalJobs.map(job=>(

<JobCard

key={job.id}

job={job}

onDelete={deleteJob}

/>

))
}

      </div>

    </>
  );
}

export default Jobs;