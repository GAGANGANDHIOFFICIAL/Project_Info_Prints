const Pdf = require("../models/Pdf");

const {
S3Client,
PutObjectCommand
}
=
require("@aws-sdk/client-s3");

const s3 =
new S3Client({

region:
process.env.AWS_REGION,

credentials:{
accessKeyId:
process.env.AWS_ACCESS_KEY_ID,

secretAccessKey:
process.env.AWS_SECRET_ACCESS_KEY
}

});

exports.uploadPdf =
async(req,res)=>{

try{

const key =

`pdfs/${
Date.now()
}-${req.file.originalname}`;

await s3.send(

new PutObjectCommand({

Bucket:
process.env.S3_BUCKET_NAME,

Key:
key,

Body:
req.file.buffer,

ContentType:
req.file.mimetype

})

);

const fileUrl =

`https://${process.env.S3_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`;

const pdf =
await Pdf.create({

userId:
req.body.userId,

username:
req.body.username,

fileName:
req.file.originalname,

fileUrl

});

res.json({

success:true,

pdf

});

}

catch(err){

console.log(err);

res.status(500).json({
error:
err.message
});

}

};

exports.getMyPdfs =
async(req,res)=>{

const files =
await Pdf.find({

userId:
req.params.userId

});

res.json(files);

};
