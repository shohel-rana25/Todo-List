import Todo from "../models/Todo.js";


// get all todos
export const getTodos=async(req, res)=>{
    try {
        const todos=await Todo.find();
        res.json(todos);

    } catch (error) {  
            console.error("❌ Error:", error.message);
    }
}

// add new todo
export const addTodo =async (req, res)=>{
    try {
        const {text}=req.body;
        const newTodo=new Todo({text});
        await newTodo.save();
        res.status(201).json(newTodo);

    } catch (error) {  
            console.error("❌ Error:", error.message);
    }
}

// delete todo

export const deleteTodo =async (req, res)=>{
    try {
        const todo=await Todo.findByIdAndDelete(req.params.id)
        res.json({message:"Todo deleted", todo});
    }  catch (error) {  
            console.error("❌ Error:", error.message);
    }
}
