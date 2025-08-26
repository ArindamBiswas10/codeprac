const express = require("express");
const app = express();
const mongoose = require("mongoose");


const userRouter = require("./routes/user");

app.use("/user", userRouter);

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI) ;
    console.log("MongoDB Connected");
  } catch (error) {
    console.error(error);
  }
}

connectDB();
