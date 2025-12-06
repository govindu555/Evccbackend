const express=require("express")
const mongoose=require("mongoose")
const cors=require("cors")
const dotenv=require("dotenv")

dotenv.config()

const PORT=process.env.PORT ||4011

const app=express()

app.use(cors())

app.use(express.json())

mongoose.connect(process.env.mongodb)
.then(()=>{
    console.log("mongodb is connecting...")
})
.catch(err=>{
    console.log(err)
})

const productSchema=new mongoose.Schema({
    name:String,
    category:String,
    image:String,
    description:String,
    price:String
})

const productModel=mongoose.model("product",productSchema)

app.get("/products",async(req,res)=>{
    try{
        const data=await productModel.find()
        res.json(data)
    }
    catch{
       console.log("error")
    }
})

app.get("/productfilter/:a",async(req,res)=>{
    try{
        let a=req.params.a
        const data=await productModel.find({category:{$regex:a}})
        res.json(data)
    }
    catch{
        console.log("error")
    }
})

app.get("/productfilter1/:a",async(req,res)=>{
    try{
        let a=req.params.a
        const data=await productModel.find({price:{$regex:a}})
        res.json(data)
    }
    catch{
        console.log("error")
    }
})

app.get("/oneitem/:id",async(req,res)=>{
    try{
        const data=await productModel.findById(req.params.id)
        res.json(data)
    }
    catch{
        console.log("error")
    }
})

const enquirieSchema=new mongoose.Schema({
    name:String,
    gmail:String,
    phone:String,
    message:String
})

const enquirieModel=mongoose.model("enquirie",enquirieSchema)

app.post("/formdata",async(req,res)=>{
    try{
        const data=new enquirieModel(req.body)
        await data.save()
        res.json("ok")
    }
    catch{
        console.log("error")
    }
})

app.get("/enquiriedata",async(req,res)=>{
    try{
        const data=await enquirieModel.find()
        res.json(data)
    }
    catch{
        console.log("error")
    }
})


app.listen(PORT,()=>{
    console.log("server is running...")
})