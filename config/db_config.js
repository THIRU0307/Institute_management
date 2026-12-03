
const mongoose = require("mongoose")


const connectdb = async () => {
    try {

        await mongoose.connect(process.env.DB_URL)
        console.log(" db connection start....");

    }
    catch (err) {
        console.log(err);


    }
}

module.exports = connectdb