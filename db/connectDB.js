const mongoose = require('mongoose');

const connectDB =async()=>{
try {
    const conn=await mongoose.connect('mongodb+srv://devasharma2342_db_user:ram123@cluster0.40lypr2.mongodb.net/apistudent?appName=Cluster0');
console.log("mongodb Connected")
} catch (error) {
    console.log(error)
}
}

module.exports=connectDB