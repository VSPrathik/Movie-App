const mongoose=require("mongoose")
const schema=new mongoose.Schema({
    FirstName:{type:String},
    Age:{type:Number},
    City:{type:String}
})

const details=mongoose.model("stud-details",schema);

module.exports=details;
