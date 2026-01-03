import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name: { type: String },
        email: { type: String },
        phone: { type: Number },
        message: { type: String }
    },
    {
        timestamps: true
    }
)

const newUser = mongoose.model("user", userSchema)

export default newUser