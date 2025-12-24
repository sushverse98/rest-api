import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import User from './models/User.js'

const app = express()

//Middlewares
app.use(express.json())
app.use(cors())

//Connect to MongoDB
mongoose
.connect("mongodb://localhost:27017/RestApiDB")
.then(()=>console.log("MongoDB connected"))
.catch((err)=>console.log(err))

//Get all Users
app.get("/users", async (req,res)=>{
    const users = await User.find(req.body);
    res.json(users)
})

//POST (Create User)
app.post("/users", async (req,res) =>{
    const user = await User.create(req.body);
    res.json(user)
})

//PUT (Update USer)
app.put("/users/:id", async (req,res) =>{
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {new: true})
    res.json(user)
})

//Delete
app.delete("/users/:id", async (req,res) =>{
    await User.findByIdAndDelete(req.params.id)
    res.json({message: "User deleted successfully"})
})

app.listen(5000, () => {
    console.log("Server running on port: 5000")
})

