const express = require("express");

const {
    createComment,getPostComments,deleteComments
} = require("../controllers/commentController");

const {
    protect
} = require("../middleware/authMiddleware");

const router = express.Router();

// create route
router.post(
    "/posts/:id/comments",
    protect,
    createComment
);

// get route
router.get(
    "/posts/:id/comments",
    getPostComments
);

// delete route
router.delete(
    "/comments/:id",
    protect,
    deleteComment
);


module.exports = router;