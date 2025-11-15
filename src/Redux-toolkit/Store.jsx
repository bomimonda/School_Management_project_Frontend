import { configureStore } from '@reduxjs/toolkit'
import AdminDashboardReducer from "./AdminSlice";


export let Store=configureStore({
    reducer:AdminDashboardReducer
})