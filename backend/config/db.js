import mongoose from "mongoose";

export const connectDB=async()=>{
    await mongoose.connect('mongodb+srv://ramagomathy:VNyT8vWWf0Q24cT8@cluster0.uef5t.mongodb.net/?').then(()=>console.log("DB Connected"));
}
export const adminEmails = ['test1@gmail.com'];
