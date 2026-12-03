const express = require("express")

const Studentrouter = express.Router()

const {getStudents ,postStudents  , updateStudent  ,  DeleteStudent} = require("../controllers/Studentcontroller")

Studentrouter.get("/", getStudents)

Studentrouter.post("/", postStudents )

Studentrouter.put("/:id", updateStudent ) // :id means id path vachu vangirukkom

Studentrouter.delete("/:id",  DeleteStudent)


module.exports = Studentrouter;