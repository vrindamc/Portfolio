const { getEducation } = require("../controllers/education.controllers.js");
const { createEducation } = require("../controllers/education.controllers.js");

const { Router } = require("express");

const router = Router();
router.route("/").get(getEducation);
router.route("/").post(createEducation);

module.exports = router;
