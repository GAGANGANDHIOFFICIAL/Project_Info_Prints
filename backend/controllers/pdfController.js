const Pdf = require("../models/Pdf");
const fs = require("fs");

const {
S3Client,
PutObjectCommand
} = require("@aws-sdk/client-s3");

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


// Upload PDF
exports.uploadPdf =
async(req,res)=>{

try{

if(!req.file){

return res
.status(400)
.json({

success:false,

error:
"No file uploaded"

});

}

const key =
`pdfs/${Date.now()}-${req.file.originalname}`;


// Supports memoryStorage + diskStorage
const body =

req.file.buffer ||

fs.readFileSync(
req.file.path
);

console.log(
"Uploading:",
req.file.originalname
);

console.log(
"Size:",
body.length
);
console.log(
"FILE SIZE:",
req.file.size
);

console.log(
"BUFFER:",
req.file.buffer?.length
);


console.log("Before S3 Upload");


await s3.send(

new PutObjectCommand({

Bucket:
process.env.S3_BUCKET_NAME,

Key:
key,

Body:
body,

ContentType:
req.file.mimetype,

ContentDisposition:
"inline"

})

);



console.log("After S3 Upload");

console.log("Before Mongo Save");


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


// Optional cleanup
if(req.file.path){

try{

fs.unlinkSync(
req.file.path
);

}catch{}

}

res.json({

success:true,

pdf

});

}

catch(err){

console.log(
"UPLOAD ERROR:",
err
);

res.status(500).json({

success:false,

error:
err.message

});

}

};


// Get User PDFs
exports.getMyPdfs =
async(req,res)=>{

try{

const files =

await Pdf.find({

userId:
req.params.userId

})

.sort({

uploadedAt:-1

});

res.json(files);

}

catch(err){

res.status(500).json({

success:false,

error:
err.message

});

}

};

