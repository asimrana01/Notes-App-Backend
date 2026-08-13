// Server Creation
const express = require('express')
const app= express()
app.use(express.json())
const notes =[]
//POST API (STORING DATA INTO THE SERVER)
app.post('/notes',(req,res)=>{
    notes.push(req.body)
    res.status(201).json({
        message: "Notes is added Successfully"
    })
})
//GET API (GETTING ALL OF THE DATA FROM THE SERVER)
app.get('/notes',(req,res)=>{
    res.status(200).json({
        message:"All Notes are displayed below",
        notes: notes
    })
})
//DELETE API (DELETING A SPECIFIC NOTE FROM THE SERVER)
app.delete('/notes/:index',(req,res)=>{
    const index= req.params.index
    delete notes[index]
    res.status(200).json({
        message:"Note is deleted"
    })
})
//PATCH API(CHANGING CONTENT OF THE NOTE IN THE SERVER)
app.patch('/notes/:index',(req,res)=>{
    const index= req.params.index
    const title= req.body.title
    const description= req.body.description
    notes[index].title=title
    notes[index].description=description
    res.status(200).json({
        message:"Note has been modified"
    })
})
//getting only one note
app.get('/notes/:index',(req,res)=>{
    const index= req.params.index
    res.status(200).json({
        message:"The current Note is",
        note:notes[index]
    })
})
module.exports=app