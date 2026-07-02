import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://aryankumar8673:8603989073@cluster0.tr64llq.mongodb.net/food-del').then(()=>{
        console.log('MongoDB is connected')
    })
}

