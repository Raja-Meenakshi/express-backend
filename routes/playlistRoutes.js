const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const controller = require("../controllers/playlistController");

router.post("/", auth, controller.add);
router.get("/", auth, controller.get);

module.exports = router;
