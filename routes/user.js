const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const reviewController = require("../controllers/users.js");

router.route("/signup")
.get(reviewController.rendersignupForm)
.post(wrapAsync(reviewController.signup));


// router.get("/signup",reviewController.rendersignupForm);
// router.post("/signup", wrapAsync(reviewController.signup));

router.route("/login")
.get(reviewController.renderloginForm)
.post(
    saveRedirectUrl,
    passport.authenticate("local",{failureRedirect:'/login',
    failureFlash:true
}),reviewController.login);

// router.get("/login",reviewController.renderloginForm);
// router.post(
//     "/login",
//     saveRedirectUrl,
//     passport.authenticate("local",{failureRedirect:'/login',
//     failureFlash:true
// }),reviewController.login);


router.get("/logOut",reviewController.logOut);

module.exports = router;
