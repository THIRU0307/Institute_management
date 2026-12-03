const mongoose = require("mongoose")


const CourseSchema = new mongoose.Schema(

    {
        coursename: {
            type: String,
            requiredc: true,
            unique: true,
            trim: true
        },
        description: {
            type: String,
            requiredc: true
        },
        duration: {
            type: String,
            requiredc: true
        },
        fees: {
            type: Number,
            requiredc: true
        },
        syllabus: {
            type: [String],
            requiredc: true
        }

    },
    {
        timestamps: true
    }

)

const Course = mongoose.model("Course", CourseSchema)

module.exports = Course