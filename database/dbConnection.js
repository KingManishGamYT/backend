import mongoose, { connect } from "mongoose";

export const dbConnection =()=> {
    mongoose
    connect(process.env.MONGO_URI, {dbName: "MERN_STACK_EVENT_PLANNER"})
    .then(() =>{
        console.log("connected to database");
    })
    .catch((err)=>{
        console.log("some error occurs while connectin to database",err);
    });
};