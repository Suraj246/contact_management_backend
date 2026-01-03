import express from 'express'
import newUser from '../schema/userSchema.js'

const userRouter = express.Router()


// create user api
userRouter.post("/create-user", async (req, res) => {
    const { name, email, phone, message } = req.body

    try {
        const userExits = await newUser.findOne({ email: email })
        if (userExits) {
            return res.status(409).json({ message: "user already exits" })
        }


        const user = new newUser({ name, email, phone, message })
        const new_user_created = await user.save()
        if (new_user_created) {
            return res.status(200).json({ message: "user created successfully" })
        }
        return res.status(400).json({ message: "user failed" })

    } catch (error) {
        res.status(400).json({ message: "server problem", error })
    }

})

//fetch all users
userRouter.get("/all-users", async (req, res) => {
    try {
        const allUsers = await newUser.find({})
        if (allUsers) {
            return res.status(200).json({ message: "all users", allUsers })
        }
    } catch (error) {
        return res.status(400).json({ message: "server problem", error })
    }
})


// delete user
userRouter.delete('/:id', async (req, res) => {
    try {
        const deleteUser = await newUser.findByIdAndDelete(req.params.id);

        if (!deleteUser) {
            return res.status(404).json({ message: "User not found" });
        }

        return res.status(200).json({ message: "User deleted successfully" });
    } catch (error) {
        return res.status(400).json({ message: "Server problem", error });
    }
});


export default userRouter