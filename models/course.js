const mongoose = require("mongoose");
const Instructor = require("./instructor");

const reviewSchema = new mongoose.Schema({
  studentName: {
    type: String,
    required: true,
  },
  rating: {
    type: Number,
    min: 1,
    max: 5,
    required: true,
  },
  comment: String,
});

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  price: Number,
  instructor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Instructor",
  },
  reviews: [reviewSchema], //reviews must be embedded inside Course documents
});

const Course = mongoose.model("Course", courseSchema);

module.exports = Course;
