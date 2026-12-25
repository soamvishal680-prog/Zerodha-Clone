const { Schema } = require("mongoose");
const passport = require("passport");

const UserSchema = new Schema({
    name: {
        type: String,
        required: true,
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
         type: String,
        required: true,
    }
});

module.exports = {UserSchema};