const express = require("express")

const {createPost,getAllPost,getSinglePost,updatePost,deletePost} = require("../controllers/postController")

const {protect} = require("../middleware/authMiddleware")

// checkPostOwner middleware anchi 
const {
    checkPostOwner
} = require("../middleware/ownerMiddleware");

// validation rules 

const{body} = require("express-validator");

const {validate} = require("../middleware/validationMiddleware")

const router = express.Router();

// Create Validation

const createPostValidation = [

    body("title")
        .trim()
        .notEmpty()
        .withMessage("Title is required")
        .isLength({ min: 3, max: 100 })
        .withMessage("Title must be between 3 and 100 characters"),

    body("content")
        .trim()
        .notEmpty()
        .withMessage("Content is required")
        .isLength({ min: 10 })
        .withMessage("Content must be at least 10 characters"),

    body("category")
        .trim()
        .notEmpty()
        .withMessage("Category is required"),

    body("tags")
        .optional()
        .isArray()
        .withMessage("Tags must be an array")

];

// Create
router.post("/",protect,createPostValidation,validate,createPost);

// Read All
router.get("/",getAllPosts);

// Read Single
route.get("/:id",getSinglePost);

//Update
router.put(
    "/:id",
    protect,
    checkPostOwner,
    updatePost
);

//Delete
router.delete(
    "/:id",
    protect,
    checkPostOwner,
    deletePost
);

module.exports = router;