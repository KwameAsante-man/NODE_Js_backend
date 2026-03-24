const express = require("express");
const dotenv = require("dotenv");

const { registerUserController } = require("./controllers/user");
const connectToDB = require("./config/databaseConnection");

// const morgan = require("morgan");
// const cookieParser = require("cookie-parser");
// const cors = require("cors");
// const helmet = require("helmet");
// const connectDB = require("./config/connectDB");
// const userRouter = require("./routes/userRoutes");

dotenv.config();

const app = express();

// app.use(
//   cors({
//     credentials: true,
//     origin: process.env.FRONTEND_URL,
//   })
// );
app.use(express.json());

app.get('/register', registerUserController)
// app.use(morgan());
// app.use(cookieParser());
// app.use(
//   helmet({
//     crossOriginResourcePolicy: false,
//   })
// );

const PORT = process.env.PORT || 8080;

// app.use("/api/user", userRouter);

connectToDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server listening on port ${PORT}`);
    });
});

