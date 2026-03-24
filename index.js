const express = require("express");
const dotenv = require("dotenv");

const { registerUserController, loginUserController } = require("./controllers/user");
const connectToDB = require("./config/databaseConnection");
const userRouter = require("./routes/user");

dotenv.config();

const app = express();

app.use(express.json());

// app.post('/api/user/register', registerUserController)
// app.post('/api/user/login', loginUserController)

app.use('/api/user', userRouter)

const PORT = process.env.PORT || 8080;

// app.use("/api/user", userRouter);

connectToDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server listening on port ${PORT}...`);
    });
});

