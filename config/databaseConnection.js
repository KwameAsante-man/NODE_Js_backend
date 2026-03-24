
const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

if (!process.env.MONGODB_URI) {
    throw new Error("Please provide MONGODB_URI...");
}

async function connectToDB() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Connection to database successful");
    } catch (error) {
        console.log("connection to database failed: ", error);
        process.exit(1);
    }
}
module.exports = connectToDB;
