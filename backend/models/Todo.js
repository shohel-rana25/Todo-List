import { text } from "express"
import mongoose from "mongoose"


const todoSchema=new mongoose.Schema({
   text : {
    type: String,
    required: true
   },
   createAt:{
    type:Date ,
    default : Date.now
   }
})

export default mongoose.model("Todo", todoSchema);