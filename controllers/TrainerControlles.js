const Trainer = require("../Models/Trainer_Model")





const getTrainer = async (req, res) => {
    try {
        let result = {}
        const name = req.params.name
        if (name) {
            result = await Trainer.find({ name: name })
            res.status(200).json({
                message: "  data received ",
                data: result
            })
        }
        else {
            let result = await Trainer.find()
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


const postTrainer =  async (req, res) => {

    try {

        const body = req.body;

        const reg = new Trainer(body);

        const result = await reg.save();

        res.status(200).json({
            message: " Trainer Regiter",
            data: result,
        })

    } catch (err) {

        console.log(err)
    }

}


const updatetrainer = async (req, res) => {

    try {
        let id = req.params.id
        let updatedata = req.body

        let result = await Trainer.findByIdAndUpdate(id, updatedata , {new:true})

        res.send({
            message: "data updated",
            result
        })
    } catch (err) {
        console.log(err)
        res.send(err)


    }
}
 

const DeleteTrainer = async (req, res) => {

    try {
        let id = req.params.id
        console.log(id)


        let result = await  Trainer.findByIdAndDelete(id)

        res.send({
            message: " data delete",
            result
        })
    } catch (err) {
        console.log(err)
        res.send(err)


    }
}

module.exports = { getTrainer ,postTrainer,updatetrainer,DeleteTrainer}