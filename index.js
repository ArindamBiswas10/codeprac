const express = require("express");
const app = express();
const mongoose = require("mongoose");


const userRouter = require("./routes/user");

app.use("/user", userRouter);

async function connectDB() {
  try {
    await mongoose.connect("mongodb+srv://Arindam:AIf3MrzInbgPYDlS@cluster0.kkzaz.mongodb.net/umang");
    console.log("MongoDB Connected");
  } catch (error) {
    console.error(error);
  }
}

connectDB();
