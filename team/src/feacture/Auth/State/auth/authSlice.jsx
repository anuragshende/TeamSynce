import { createSlice } from "@reduxjs/toolkit";


let authSlices =  createSlice({
        
    name:"auth",
    initialState:{
         employee:null,
         isLoading:false
    },

    reducers:{

         addEmployee:(state,action)=>{
              state.employee = action.payload;
              state.isLoading = false;
         },

         removeEmployee:(state,action)=>{
            state.employee = null;
            state.isLoading = false;
         }

    }
})


export let {addEmployee,removeEmployee} = authSlices.actions;
export default authSlices.reducer