const mongoose = require('mongoose');
const { Schema } = mongoose;
const {dotenv} = require('dotenv');
dotenv.config();


const userSchema = new Schema({
    name: String,
    email: String,
    age: Number
});

const adminSchema = new Schema({
    name: String,
    email: String,
    age: Number,
});

const courseSchema = new Schema({
    title: String,
    description: String,
    duration: Number
});

const User = mongoose.model('User', userSchema);
const Admin = mongoose.model('Admin', adminSchema);
const Course = mongoose.model('Course', courseSchema);

module.exports = { User, Admin, Course };