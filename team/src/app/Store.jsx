import {configureStore} from  "@reduxjs/toolkit"
import authReducer from "../feacture/Auth/State/auth/authSlice.jsx"

export const store = configureStore({
    reducer:{
       auth: authReducer,
    }
});