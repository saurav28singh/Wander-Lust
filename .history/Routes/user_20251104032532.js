const express= require("express");
const router =express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const userController =require("../controllers/users.js");

router.get("/signup", (req,res)=>{
    res.render("users/signup.ejs");
})

router.post("/signup" , wrapAsync(userController.signup));

router.get("/login" , (req,res)=>{
    res.render("users/login.ejs");
});

router.post("/login",saveRedirectUrl, passport.authenticate("local" , {failureRedirect : '/login' , failureFlash : true}) ,async(req,res)=>{
    res.flash("success" , "welcome to WanderLust! you are logged in");
    let redirectUrl=req.locals.redirectUrl || "/listings"
    res.redirect(redirectUrl);
});

router.get("/logout" , (req,res)=>{
    req.logout((err)=>{
        if(err) {
            next(err);
        }
        req.flash("success","you are logged out");
        res.redirect("/listings");
    })
})

module.exports = router;