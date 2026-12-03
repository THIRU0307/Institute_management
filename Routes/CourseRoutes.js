const express = require("express")

const CourseRouter =  express.Router()

const { getCourse, postCourse, updateCourse,  DeleteCourse } = require("../controllers/CourseController")



CourseRouter.get("/", getCourse)
CourseRouter.post("/", postCourse)
CourseRouter.put("/:id", updateCourse)
CourseRouter.delete("/:id", DeleteCourse)

module.exports = CourseRouter