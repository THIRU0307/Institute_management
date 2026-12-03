const express = require("express")

const Trainerrouter = express.Router()


const {getTrainer ,postTrainer,updatetrainer,DeleteTrainer} = require("../controllers/TrainerControlles")


Trainerrouter.get("/", getTrainer)

Trainerrouter.post("/", postTrainer)

Trainerrouter.put("/:id", updatetrainer) 

Trainerrouter.delete("/:id", DeleteTrainer)


module.exports = Trainerrouter;