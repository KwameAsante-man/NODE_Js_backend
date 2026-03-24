const express = require('express')

const { registerUserController, loginUserController, logoutUserController } = require('../controllers/user')
const auth = require('../middleware/auth')

const userRouter = express.Router()

userRouter.post("/register", registerUserController);
userRouter.post("/login", loginUserController);
userRouter.get("/logout", auth, logoutUserController);

module.exports = userRouter;