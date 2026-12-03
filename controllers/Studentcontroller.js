const Student = require("../Models/Student_Model")




const getStudents = async (req, res) => {
    try {
        let result = {}
        const name = req.params.name
        if (name) {
            result = await Student.find({ name: name })
            res.status(200).json({
                message: "  data received ",
                data: result
            })
        }
        else {
            let result = await Student.find()
            res.status(200).json({
                message: "  data received ",
                data: result
            })
        }
    }
    catch (err) {
        console.log(err)
    }
}

const postStudents = async (req, res) => {

    try {

        const body = req.body;

        const reg = new Student(body);

        const result = await reg.save();

        res.status(200).json({
            message: " Student Regiter",
            data: result,
        })

    } catch (err) {

        console.log(err)
    }

}


const updateStudent = async (req, res) => {

    try {
        let id = req.params.id
        let updatedata = req.body

        let result = await Student.findByIdAndUpdate(id, updatedata ,{new:true}) 

        res.send({
            message: "data updated",
            result
        })
    } catch (err) {
        console.log(err)
        res.send(err)


    }
}
 

const DeleteStudent = async (req, res) => {

    try {
        let id = req.params.id
        console.log(id)


        let result = await  Student.findByIdAndDelete(id)

        res.send({
            message: " data delete",
            result
        })
    } catch (err) {
        console.log(err)
        res.send(err)


    }
}


module.exports = { getStudents, postStudents , updateStudent  ,  DeleteStudent}