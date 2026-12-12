const mongoose = require("mongoose");

const { Schema } = mongoose;



const userSchema = new Schema({

    firstName: {
        type: String,
        required: true,
        minLength: 3,
        maxLength: 20
    },

    lastName: {
        type: String,
        minLength: 3,
        maxLength: 20
    },

    emailId: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
        immutable: true
    },

    password: {
        type: String,
        required: true,
        minLength: 6
    },

    age: {
        type: Number,
        min: 13,
        max: 80
    },

    authProvider: {
        type: String,
        enum: ["local", "google"],
        default: "local"
    },

    profilePicture: {
       type: String
    },

    resetPasswordToken: {
        type: String
    },

    resetPasswordExpires: {
        type: Date
    }

}, {
    timestamps: true
});

const User = mongoose.model("User", userSchema);

module.exports = User;