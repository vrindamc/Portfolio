const {
  getProject,
  deleteProject,
} = require("../controllers/project.controllers.js");
const { createProject } = require("../controllers/project.controllers.js");
const { updateProject } = require("../controllers/project.controllers.js");
const { getProjectById } = require("../controllers/project.controllers.js");

const { Router } = require("express");

const router = Router();

router.route("/").get(getProject);
router.route("/").post(createProject);
router.route("/:id").put(updateProject);
router.route("/:id").get(getProjectById).delete(deleteProject);

module.exports = router;
