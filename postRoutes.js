const router = require("express").Router();
const auth = require("../middleware/authMiddleware");

const {
  getPosts,
  createPost,
  updatePost,
  deletePost,
  addComment
} = require("../controllers/postController");

router.get("/", getPosts);
router.post("/", auth, createPost);
router.put("/:id", auth, updatePost);
router.delete("/:id", auth, deletePost);
router.post("/:id/comments", auth, addComment);

module.exports = router;
