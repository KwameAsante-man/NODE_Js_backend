const jwt = require("jsonwebtoken");
const UserModel = require("../models/userModel");

const generateAccessToken = async (getExistingUserId) => {
    const token = await jwt.sign(
        { id: getExistingUserId },
        process.env.ACCESS_TOKEN_SECRET_KEY,
        {
            expiresIn: "5h",
        }
    );
    return token;
};

const generateRefreshToken = async (getExistingUserId) => {
    const token = await jwt.sign(
        { id: getExistingUserId },
        process.env.ACCESS_TOKEN_SECRET_KEY,
        {
            expiresIn: "5d",
        }
    );
    await UserModel.findOneAndUpdate(
        { _id: getExistingUserId },
        { refresh_token: token }
    );
    return token;
};

module.exports = { generateAccessToken, generateRefreshToken };