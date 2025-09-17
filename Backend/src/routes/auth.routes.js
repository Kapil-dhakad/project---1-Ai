const express = require('express');
const validation = require("../middlewares/validaton.middleware")
const authController = require("../controllers/auth.controller");
// const passport = require('passport');

const router = express.Router();


router.post("/register", validation.registerUserValidation, authController.registerUser)
router.post("/login", validation.loginUserValidation, authController.loginUser)
router.post("/logout", authController.logout)

// Google Auth routes
// router.get("/google",
//   passport.authenticate("google", { scope: ["profile", "email"] })
// );

// router.get(
//   "/google/callback",
//   passport.authenticate("google", { failureRedirect: "/" }),
//   (req, res) => {
//     // Redirect frontend with token or profile
//     res.redirect("http://localhost:5173/dashboard"); 
//   }
// );


module.exports = router;