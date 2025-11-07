const Listing = require("../models/listing");

module.exports.index = async (req, res) => {
  const allListings = await Listing.find({});
  res.render("listings/index.ejs", { allListings });
}

module.exports.renderNewForm = (req, res) => {
  res.render("listings/new.ejs");
}

 module.exports.showListing=  async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/show.ejs", { listing });
  }

 module.exports.createListing =  async (req, res,next) => {
     try {
    const newListing = new Listing(req.body.listing);

    if (req.file) {
      // Save the uploaded file's URL so the browser can access it
      newListing.image = {
        url: `/uploads/${req.file.filename}`,
        filename: req.file.filename
      };
    }
  
  await newListing.save();
  req.flash("success", "New Listing Created");
  res.redirect("/listings"); 
}catch (err) {
    next(err);
     }
};

  module.exports.editListing =  async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/edit.ejs", { listing });
  }

 module.exports.updateListing =  async (req, res) => {
    let { id } = req.params;
    await Listing.findByIdAndUpdate(id, { ...req.body.listing });
    res.redirect(`/listings/${id}`);
  }

 module.exports.deleteListing = async (req, res) => {
  let { id } = req.params;
  let deletedListing = await Listing.findByIdAndDelete(id);
  console.log(deletedListing);
  req.flash("success", " Listing deleted");
  res.redirect("/listings");
}