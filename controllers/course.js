//Always start with importing the router.

const router = require("express").Router();
const Course = require("../models/course");
const Instructor = require("../models/instructor");

//Creating a course

router.get("/new", async (req, res) => {
  const instructors = await Instructor.find();
  res.render("course-create.ejs", { instructors });
});

router.post("/", async (req, res) => {
  try {
    await Course.create(req.body);
    res.redirect("/courses");
  } catch (err) {
    console.log(err);
  }
});

//Getting all courses (populate instructor)
router.get("/", async (req, res) => {
  const courses = await Course.find().populate("instructor");
  res.render("courses.ejs", { courses });
});

//Getting a course by ID
router.get("/:id", async (req, res) => {
  const courseByID = await Course.findById(req.params.id).populate(
    "instructor"
  );
  res.render("course-by-id.ejs", { courseByID });
});

//Updating a course

router.get("/update/:id", async (req, res) => {
  const updatedCourse = await Course.findByIdAndUpdate(req.params.id, req.body);
  res.render("/courses/$(req.params.id");
});

//Deleting a course

router.get("/delete/:id", async (req, res) => {
  await Course.findByIdAndDelete(req.params.id); //no need to store in a const
  res.render("/courses");
});

//Embedded reviews

router.post("/:id/reviews", async (req, res) => {
  const course = await Course.findById(req.params.id);
  course.reviews.push(req.body);
  await course.save();
  res.redirect("/courses/${req.params.id}");
});

router.get("/:id/reviews", async (req, res) => {
  const course = await Course.findById(req.params.id);
  res.render("reviews.ejs", { reviews: course.reviews });
});

module.exports = router;
