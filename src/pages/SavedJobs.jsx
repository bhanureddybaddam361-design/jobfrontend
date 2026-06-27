import { useSelector,useDispatch } from "react-redux";

import { removeJob } from "../features/savedJobSlice";

function SavedJobs(){

const dispatch=useDispatch();

const jobs=useSelector(

state=>state.savedJobs

);

return(

<div>

<h1 className="page-title">

Saved Jobs

</h1>

<div className="jobs-grid">

{

jobs.length===0?

<h2>No Saved Jobs</h2>

:

jobs.map(job=>(

<div

className="card"

key={job.id}

>

<img

src={job.image}

alt={job.title}

/>

<div className="card-body">

<h2>{job.title}</h2>

<h3>{job.company}</h3>

<p>{job.salary}</p>

<button

className="delete-btn"

onClick={()=>dispatch(removeJob(job.id))}

>

Remove

</button>

</div>

</div>

))

}

</div>

</div>

);

}

export default SavedJobs;