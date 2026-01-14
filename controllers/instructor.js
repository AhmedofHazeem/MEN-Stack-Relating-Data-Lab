//Always start with importing the router.

const router = require("express").Router();
const Instructor = require("../models/instructor");

//now the GETs, the router.gets

// Creating the instructor:

router.get("/new", (req, res) => {
  res.render("instructor-create.ejs");
});

router.post("/", async (req, res) => {
  try {
    await Instructor.create(req.body);
    res.redirect("/instructors");
  } catch (error) {
    console.log(error);
  }
});

//Getting ALL the instructors

router.get("/", async (req, res) => {
  const allInstructors = await Instructor.find();
  res.render("all-Instructors.ejs", { allInstructors });
});

//Now for getting Instructor by ID
router.get("/:id", async (req, res) => {
  const anInstructor = await Instructor.findById(req.params.id);
  res.render("instructor-by-id.ejs", { anInstructor });
});

module.exports = router;
