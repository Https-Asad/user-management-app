const mongoose = require('mongoose')

const connect = mongoose.connect('mongodb://127.0.0.1:27017/login-app')


const userScehma = mongoose.Schema({
    username:String,
    email:String,
    image:String
})


module.exports = mongoose.model("user",userScehma)