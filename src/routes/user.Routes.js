const express = require("express");
const { getUsersByWorkspace, assignRole, updateUser, deleteUser } = require("../controller/userController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect); 

router.get("/workspace/:workspaceId", getUsersByWorkspace);
router.post("/assign-role", assignRole);
router.put("/:userId", updateUser);
router.delete("/:userId", deleteUser);

module.exports = router;
