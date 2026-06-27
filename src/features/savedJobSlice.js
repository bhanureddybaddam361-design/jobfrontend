import { createSlice } from "@reduxjs/toolkit";

const initialState = JSON.parse(

localStorage.getItem("savedJobs")

) || [];

const savedJobSlice = createSlice({

name:"savedJobs",

initialState,

reducers:{

addJob:(state,action)=>{

const exists = state.find(

job=>job.id===action.payload.id

);

if(!exists){

state.push(action.payload);

localStorage.setItem(

"savedJobs",

JSON.stringify(state)

);

}

},

removeJob:(state,action)=>{

const updated = state.filter(

job=>job.id!==action.payload

);

localStorage.setItem(

"savedJobs",

JSON.stringify(updated)

);

return updated;

}

}

});

export const{

addJob,

removeJob

}=savedJobSlice.actions;

export default savedJobSlice.reducer;