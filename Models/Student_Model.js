const mongoose = require("mongoose")


const StudentSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            requried: true,
            trim: true
        },
        phone: {
            type: String,
            requried: true,
            unique: true
        },
        age: {
            type: Number,
            requried: true,

        },
        email: {
            type: String,
            requried: true,
            unique: true,
            lowercase: true
        },
        yearofpassout: {
            type: Number,
            requried: true,

        },
        qualification: {
            type: String,
            requried: true,

        },
        gender: {
            type: String,
            enum: ["Male", "Female", "Others"],
            requried: true,

        }

    },
    {
        timestamps: true
    }

)

const Student = mongoose.model("Student", StudentSchema)

module.exports = Student 