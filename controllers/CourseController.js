const Course = require("../Models/CourseModels")


const getCourse = async (req, res) => {
    try {
        let result = await Course.find()
        res.status(200).json({
            message: "  data received ",
            data: result
        })
    }
    catch (err) {
        console.log(err)
    }
}

const postCourse = async (req, res) => {

    try {

        const body = req.body;

        const reg = new Course (body);

        const result = await reg.save();

        res.status(200).json({
            message: " Student Regiter",
            data: result,
        })

    } catch (err) {

        console.log(err)
    }

}


const updateCourse = async (req, res) => {

    try {
        let id = req.params.id
        let updatedata = req.body

        let result = await Course .findByIdAndUpdate(id, updatedata ,{new:true})

        res.send({
            message: "data updated",
            result
        })
    } catch (err) {
        console.log(err)
        res.send(err)


    }
}


const DeleteCourse = async (req, res) => {

    try {
        let id = req.params.id
        console.log(id)


        let result = await Course .findByIdAndDelete(id)

        res.send({
            message: " data delete",
            result
        })
    } catch (err) {
        console.log(err)
        res.send(err)


    }
}


module.exports = { getCourse, postCourse, updateCourse,  DeleteCourse }


