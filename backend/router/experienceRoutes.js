const { getExperience } = require("../controllers/experience.controllers.js");
const {
  createExperience,
} = require("../controllers/experience.controllers.js");

const { Router } = require("express");

const router = Router();
router.route("/").get(getExperience);
router.route("/").post(createExperience);

module.exports = router;
