const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: [true, "Provide name"],
        },
        email: {
            type: String,
            required: [true, "Provide email"],
        },
        password: {
            type: String,
            required: [true, "Provide password"],
        },
        avatar: {
            type: String,
            default: "",
        },
        mobile: {
            type: Number,
            default: "",
        },
        refresh_token: {
            type: String,
            default: "",
        },
        verify_email: {
            type: Boolean,
            default: false,
        },
        last_login_date: {
            type: Date,
            default: "",
        },
        status: {
            type: String,
            enum: ["Active", "Inactive", "Suspended"],
            default: "Active",
        },


    },
    { timestamps: true }
);

const UserModel = mongoose.model("User", userSchema);

module.exports = UserModel;