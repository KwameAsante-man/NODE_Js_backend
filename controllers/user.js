const UserModel = require("../models/userModel");
const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");

dotenv.config();
const {
    generateAccessToken,
    generateRefreshToken,
} = require("../config/genereateToken");

// const sendEmail = require("../config/sendEmail");
// const verifyEmailTemplate = require("../utils/verifyEmailTemplate");
// const uploadImageToCloudinary = require("../utils/uploadImageToCloudinary");
// const generateOtp = require("../utils/generateOtp");
// const forgotPasswordEmailTemplate = require("../utils/forgotPasswordEmailTemplate");

async function registerUserController(req, res) {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(401).json({
                message: "Provide username, email and password",
                success: "false",
                error: "true",
            });
        }

        const existingUser = await UserModel.findOne({ email });
        if (existingUser) {
            return res.json({
                message: "Already registered user, Go to Login Page",
                success: "false",
                error: "true",
            });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const payload = {
            username,
            email,
            password: hashedPassword,
        };

        const newUser = new UserModel(payload);
        const data = await newUser.save();

        // const verifyEmailUrl = `${process.env.FRONTEND_URL}/verify_email?code=${data._id}`;

        // const verifyEmail = await sendEmail(
        //   email,
        //   "BLINKEYit app verification",
        //   verifyEmailTemplate(username, verifyEmailUrl)
        // );

        return res.status(201).json({
            message: "User registered successfully",
            success: "true",
            error: "false",
            data: data,
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            success: "false",
            error: "true",
        });
    }
}

async function loginUserController(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Please provide email and password",
                success: "false",
                error: "true",
            });
        }

        const existingUser = await UserModel.findOne({ email });
        if (!existingUser) {
            return res.status(400).json({
                message: "User not registered",
                success: "false",
                error: "true",
            });
        }
        if (existingUser.status !== "Active") {
            return res.json({
                message: "Refer to Admin",
                success: "false",
                error: "true",
            });
        }

        const checkPassword = await bcrypt.compare(password, existingUser.password);
        if (!checkPassword) {
            return res.status(400).json({
                message: "Check password",
                success: "false",
                error: "true",
            });
        }

        const accessToken = await generateAccessToken(existingUser._id);
        const refreshToken = await generateRefreshToken(existingUser._id);

        const updatedUserDetails = await UserModel.findByIdAndUpdate(
            existingUser?._id,
            {
                last_login_date: new Date(),
            }
        );

        const CookieOptions = {
            httpOnly: true,
            secure: true,
            samesite: "None",
        };

        res.cookie("accessToken", accessToken, CookieOptions);
        res.cookie("refreshToken", refreshToken, CookieOptions);

        return res.status(201).json({
            message: "Login successful",
            success: "true",
            error: "false",
            data: {
                accessToken,
                refreshToken,
            },
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            success: "false",
            error: "true",
        });
    }
}

// async function logoutUserController(req, res) {
//     try {
//         const userInfo = req.userInfo;
//         const CookieOptions = {
//             httpOnly: true,
//             secure: true,
//             sameSite: "None",
//         };
//         res.clearCookie("accessToken", CookieOptions);
//         res.clearCookie("refreshToken", CookieOptions);

//         await UserModel.findByIdAndUpdate({ _id: userInfo }, { refresh_token: "" });

//         return res.status(200).json({
//             message: "Logged out successfully",
//             success: "true",
//             error: "false",
//         });
//     } catch (error) {
//         return res.status(500).json({
//             message: error.message || error,
//             success: "false",
//             error: "true",
//         });
//     }
// }

module.exports = {
    registerUserController, loginUserController,
    //  logoutUserController
}