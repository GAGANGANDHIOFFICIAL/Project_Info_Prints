const Pdf = require("../models/Pdf");

const getDashboard = async (req,res)=>{

try{

const userId = req.params.userId;

const files =
await Pdf.find({
userId
})
.sort({
uploadedAt:-1
});

res.json({
success:true,
totalFiles:files.length,
files
});

}

catch(err){

res.status(500).json({
success:false,
message:err.message
});

}

};

module.exports = {
getDashboard
};
