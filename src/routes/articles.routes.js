const router = require("express").Router();
const validate = require("../middlewares/validate.middleware");
const verifyToken = require("../middlewares/auth.middleware");
const requireRole = require("../middlewares/role.middleware");
const {
  createArticleSchema,
  updateArticleSchema,
  listArticlesSchema,
} = require("../utils/articles.validation");
const {
  listArticles,
  createArticle,
  updateArticle,
  deleteArticle,
} = require("../controllers/articles.controller");

// Public List (dengan validasi query params)
router.get("/", validate(listArticlesSchema), listArticles);

// Protected Create (User/Admin)
router.post(
  "/",
  verifyToken,
  requireRole("user", "admin"),
  validate(createArticleSchema),
  createArticle
);

// Protected Update (Owner/Admin - Cek logic owner di Service layer)
router.put(
  "/:id",
  verifyToken,
  validate(updateArticleSchema),
  updateArticle
);

// Protected Delete (Admin Only)
router.delete(
  "/:id",
  verifyToken,
  requireRole("admin"),
  deleteArticle
);

module.exports = router;