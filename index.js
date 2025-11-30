const express=require("express")
const app=express()
const mongoose=require("mongoose")
const User=require('./movie_model')
const cors=require("cors")
app.use(cors())

app.use(express.json())

mongoose.connect("mongodb://localhost:27017/sathya").then(()=>{
    console.log("connected to database")
})
.catch((err)=>{
    console.log(err)
});

app.get('/list',async(req,res)=>{
    const list = await User.find()
    res.json(list)
});

app.post('/register',async(req,res)=>{
    const body=req.body;
    const user=await new User(body)
    await user.save()
    res.json({message: "user registered",user});
});


app.put("/update/:id",async(req,res)=>{
    console.log("Body: ",req.body);
    const newdetail= await User.findByIdAndUpdate(req.params.id,req.body,{new:true});
    res.json(newdetail)
});


app.listen(3004,()=>{
    console.log("server is running at port 3004")
});































































