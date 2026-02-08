const mongoose = require("mongoose");
const Schema = mongoose.Schema;

let listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    discription:{
        type: String,
    },
    image:{
        filename: String,
        url: String, 
    },
    price: Number, 
    location: String, 
    country: String
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;