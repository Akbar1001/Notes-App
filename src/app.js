const express=require('express')
const noteModel=require('./models/note.model')


const app=express() // server installed OR instance of a server is created
app.use(express.json())

/*
CRUD operation

C -> create
R -> read
U -> update
D -> Delete

*/

// api for storing info in database
app.post('/notes',async (req,res) =>{
    
    const data=req.body // {tiltle , description} 
    await noteModel.create({
        title:data.title,
        description:data.description
    })

    res.status(201).json({
        message :"Note created"
    })
})
// api for getting the data
app.get('/notes',async (req,res)=>{

    const notes= await noteModel.find()

    res.status(200).json({
        message: "Notes fetched successfully",
        notes: notes
    })
    /*
        find() -> return an array of data 
        findOne() -> return a single data
    */
})

//api for deleting a data on the basis of id
app.delete('/notes/:id',async (req,res)=>{
    
    const id=req.params.id

    await noteModel.findOneAndDelete({_id : id})

    res.status(200).json({
        message: "Note deleted Successfully"
    })
})

// api for updating the data in database
app.patch('/notes/:id',async (req,res)=>{
    const id=req.params.id
    const nd=req.body.description   //new description

    await noteModel.findOneAndUpdate({ _id : id }, {description : nd})

    res.status(200).json({
        message:"note's Description updated successfully"
    })
})


module.exports=app