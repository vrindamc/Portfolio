const { getSkills } = require("../controllers/skills.controllers.js");
const { createSkills } = require("../controllers/skills.controllers.js");

const { Router } = require("express");

const router = Router();
router.route("/").get(getSkills);
router.route("/").post(createSkills);

module.exports = router;
