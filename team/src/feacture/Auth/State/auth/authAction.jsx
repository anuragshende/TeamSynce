import { createAsyncThunk } from "@reduxjs/toolkit";
import { axiosinstance } from "../../../../Config/axiosInstance";


export let loginEmployee =  createAsyncThunk ('auth/login', async(creadiantial, thunkApi)=>{
             
    
     try 
     {
            let res = await axiosinstance.post("/auth/login",creadiantial);
            console.log(res)
     }  catch(error)
     {
        return new thunkApi.rejectWithValue(error)
     }

          
})