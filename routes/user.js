const express = require('express')

const { registerUserController, loginUserController } = require('../controllers/user')
const userRouter = express.Router()

userRouter.post("/register", registerUserController);
userRouter.post("/login", loginUserController);
// userRouter.get("/logout", auth, logoutUserController);

module.exports = userRouter;