const express = require("express")
require('dotenv').config()
const connectdb = require("./config/db_config")
const StudentRoute = require("./Routes/StudentsRoutes")
const TrainerRoute = require("./Routes/TrainerRoutes")
const CourseRouter =require("./Routes/CourseRoutes")

const app = express()
app.use(express.json())

connectdb()

app.use("/students", StudentRoute)
app.use("/Trainer",  TrainerRoute);
app.use("/Course" , CourseRouter )


app.listen(process.env.PORT, () => {
    console.log("server start port number 3000");

})

