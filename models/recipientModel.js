let mongoose = require("mongoose");

var recipientDetailsCollectionObj = {
    email : {type : String, required : true, index : true , unique : true},
    contactno : String,
    aadharfrontpicpath : String,
    aadharbackpicpath : String,
    name : String,
    dob : Date,
    gender : String,
    address : String
};
var ver = {
    versionKey : false
};

var schema = new mongoose.Schema(recipientDetailsCollectionObj , ver);
var recipientDetailsCollectionObjref = mongoose.model("recipientCollection2025" , schema);

module.exports = recipientDetailsCollectionObjref;