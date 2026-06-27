import { Link } from "react-router-dom";

import { useDispatch } from "react-redux";

import { addJob } from "../features/savedJobSlice";

function JobCard({job,onDelete}){

const dispatch=useDispatch();

return(

<div className="card">

<img

src={job.image}

alt={job.title}

/>

<div className="card-body">

<h2>{job.title}</h2>

<h3>{job.company}</h3>

<p>{job.location}</p>

<p>{job.salary}</p>

<div className="card-buttons">

<Link

className="view-btn"

to={`/jobs/${job.id}`}

>

View

</Link>

<Link

className="edit-btn"

to={`/edit-job/${job.id}`}

>

Edit

</Link>

<button

className="save-btn"

onClick={()=>dispatch(addJob(job))}

>

Save

</button>

<button

className="delete-btn"

onClick={()=>onDelete(job.id)}

>

Delete

</button>

</div>

</div>

</div>

);

}

export default JobCard;