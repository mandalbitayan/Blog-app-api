const express = require("express")

const {body} = require("express-validator");

const {registerUser,loginUser,getProfile} = require("../controllers/authControllers")

const {validate} = require("../middleware/validationMiddleware")


// Register Validation
const registerValidation = [

    body("name")
        .trim()
        .notEmpty()
        .withMessage("Name is required")
        .isLength({ min: 2, max: 50 })
        .withMessage(
            "Name must be between 2 and 50 characters"
        ),

    body("email")
        .trim()
        .notEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Please provide a valid email"),

    body("password")
        .notEmpty()
        .withMessage("Password is required")
        .isLength({ min: 6 })
        .withMessage(
            "Password must be at least 6 characters"
        )

];

// Login validation
const loginValidation = [

    body("email")
        .trim()
        .notEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Please provide a valid email"),

    body("password")
        .notEmpty()
        .withMessage("Password is required")

];

const router = express.Router();

// create route for registerUser
router.post("/register",registerUser);
router.post(
    "/login",
    loginValidation,
    validate,
    loginUser
);
router.post("/profile",getProfile)

module.exports = router