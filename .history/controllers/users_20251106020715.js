const User = require("../models/user");

module.exports.renderSignupForm = (req,res)=>{
    res.render("users/signup.ejs");
}


module.exports.signup =async(req,res)=>{
    try{
          let {username,email,password} = req.body;
   const newUser = new User({email, username});
  const registeredUser = await User.register(newUser , password);
  console.log(registeredUser);
  req.login(registeredUser, (err) =>{
    if(err) {
        return next (err);
    }
      req.flash("success", "Welcome to WanderLust");
  res.redirect("/listings");
  });


    } catch (e) {
        req.flash("error" , e.message);
        res.redirect("/signup");
    }
};

module.exports.loginForm = (req,res)=>{
    res.render("users/login.ejs");
};

// module.exports.login   = async(req,res)=>{
//     req.flash("success" , "welcome to WanderLust! you are logged in");
//     let redirectUrl=req.locals.redirectUrl || "/listings"
//     res.redirect(redirectUrl);
// };
module.exports.login = (req, res) => {
  req.flash("success", "Welcome to WanderLust! You are logged in");
  const redirectUrl = req.session.returnTo || "/listings";
  delete req.session.returnTo; // remove it after redirect
  res.redirect(redirectUrl);
};


module.exports.logOut =  (req,res)=>{
    req.logout((err)=>{
        if(err) {
            next(err);
        }
        req.flash("success","you are logged out");
        res.redirect("/listings");
    })
}