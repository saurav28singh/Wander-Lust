if(process.env.NODE_ENV != "production"){
  require('dotenv').config();
}


const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const wrapAsync = require("./utils/wrapAsync.js");
const ExpressError = require("./utils/ExpressError.js");
const {listingSchema} = require("./schema.js");
const flash = require("connect-flash");
const passport= require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");

const listingRouter = require("./Routes/listing.js");
const userRouter = require("./Routes/user.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";
// const dbUrl = process.env.WANDERLUSTDB_URL;

main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname,"public")));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


const session = require("express-session");
const sessionOptions = {
  secret: process.env.SECRET,
  resave: false,
  saveUninitialized: true,
};

// app.get("/", (req, res) => {
//   res.send("Hi, I am root");
// });

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


app.use((req,res,next)=>{
  res.locals.success = req.flash("success");
  res.locals.currUser= req.user;
  
  next();
})

// app.get("./demoUser",  async(req,res) =>{
//   let fakeUser = new User({
//     email: "student@gmail.com",
//     username : "delta-student"
//   });

// let registeredUser = await User.register(fakeUser,"helloWorld");
// res.send(registeredUser);

// })



app.use("/listings", listingRouter);
app.use("/", userRouter);

// app.all("*", (req, res, next) => {
//   next(new ExpressError(404, "Page not Found!"));
// });

app.use((err,req,res,next) => {
  let{statusCode=500,message = "Something went Wrong!"} = err;
  res.status(statusCode).render("error.ejs",{message});
  // res.status(statusCode).send(message);
}); 

app.listen(8080, () => {
  console.log("server is listening to port 8080");
});