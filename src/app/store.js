import { configureStore } from "@reduxjs/toolkit";

import savedJobReducer from "../features/savedJobSlice";

export const store = configureStore({

  reducer:{

    savedJobs:savedJobReducer

  }

});