const mongoose = require("mongoose")

const TrainerSchema = new mongoose.Schema(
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
        gender: {
            type: String,
            enum: ["Male", "Female", "Others"],
            requried: true,

        },
        experience: {
            type: Number,
            requried: true,

        },
        techstack: {
            type: [String],
            requried: true,

        }


    },
    {
        timestamps: true
    }

)
const Trainer = mongoose.model("Trainer", TrainerSchema)

module.exports = Trainer
