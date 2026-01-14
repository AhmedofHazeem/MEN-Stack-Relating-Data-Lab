const express = require("express");
const app = express();
const mongoose = require("mongoose");
const dotenv = require("dotenv").config();
const morgan = require("morgan");

const courseRoute = require("./controllers/course");
const instructorRoute = require("./controllers/instructor");

app.use(express.urlencoded({ extended: false }));
app.use(morgan("dev"));

async function connectToDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("Connected to database successfully!");
  } catch (error) {
    console.log("Error occured", error);
  }
}

connectToDB();

//Routes

app.use("/courses", courseRoute);
app.use("/instructors", instructorRoute);

app.listen(3000, () => {
  console.log("App is working");
});
