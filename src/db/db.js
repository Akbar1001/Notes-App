const mongoose=require('mongoose')

async function connectDB(){

    await mongoose.connect("mongodb+srv://user1:t3iMpVYEJBzxbBtU@notes.pdkiy0f.mongodb.net/hall")
    
    console.log("Server connected to database");
}
module.exports=connectDB