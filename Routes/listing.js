const express= require("express");
const router =express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const {listingSchema} = require("../schema.js");
const ExpressError = require("../utils/ExpressError.js");
const Listing = require("../models/listing.js");
const {isloggedIn} = require("../middleware.js");
const listingcontroller =require("../controllers/listings.js");
const multer  = require('multer')
const upload = multer({ dest: 'uploads/' })


const validateListing = (req,res,next) =>{
  let {error} = listingSchema.validate(req.body);
 if(error){
  let errMsg = error.detail.map((el) => el.message).join(",");
  throw new ExpressError(400, errMsg)
 } else {
  next();
 }
}

router.route("/")
.get( wrapAsync(listingcontroller.index))
.post( isloggedIn , upload.single('listing[image]'),validateListing, wrapAsync(listingcontroller.createListing));
// .post( upload.single('listing[image]'),(req,res)=>{
//   res.send(req.file);
// })

//New Route
router.get("/new", isloggedIn , listingcontroller.renderNewForm);

router.route("/:id")
.get(wrapAsync(listingcontroller.showListing))
.put( isloggedIn ,validateListing, wrapAsync(listingcontroller.updateListing))
.delete( isloggedIn , wrapAsync(listingcontroller.deleteListing));


//Edit Route
router.get("/:id/edit", isloggedIn , wrapAsync(listingcontroller.editListing));


module.exports = router;