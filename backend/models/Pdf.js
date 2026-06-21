const mongoose =
require("mongoose");

const pdfSchema =
new mongoose.Schema({

userId:String,

username:String,

fileName:String,

fileUrl:String,

uploadedAt:{
type:Date,
default:Date.now
}

});

module.exports =
mongoose.model(
"Pdf",
pdfSchema
);
