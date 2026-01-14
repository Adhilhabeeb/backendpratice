let mongoose=require("mongoose")


let userschma=new mongoose.Schema({
    name:String,
    email:String,
    password:String
})

let usermodel=mongoose.model('user',userschma)
module.exports=usermodel