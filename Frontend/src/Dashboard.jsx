import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {

const [files, setFiles] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
loadFiles();
}, []);

const loadFiles = async () => {

try {

const res =
await axios.get(
"http://13.207.2.19:5000/api/pdf/dashboard/123"
);

console.log("API DATA:", res.data);

setFiles(
res.data.files || []
);

}

catch (err) {

console.log(
"Dashboard Error:",
err
);

}

finally {

setLoading(false);

}

};

if (loading) {

return (

<div style={{ padding: "40px" }}>
Loading Dashboard...
</div>

);

}

return (

<div
style={{
padding: "40px",
background: "#f5f5f5",
minHeight: "100vh"
}}
>

<h1>📂 My Dashboard</h1>

<h3>
Total Uploads: {files.length}
</h3>

<div
style={{
display: "grid",
gridTemplateColumns:
"repeat(auto-fill,minmax(320px,1fr))",
gap: "20px"
}}
>

{files.map((file) => {

const pdfUrl =
file.fileUrl ||
file.s3Url ||
file.url;

return (

<div
key={file._id}
style={{
background: "white",
padding: "20px",
borderRadius: "10px",
boxShadow:
"0 2px 8px rgba(0,0,0,.1)"
}}
>

<h3>
📄 {file.fileName}
</h3>

<p>
👤 {file.username}
</p>

<p>
📅 {
file.uploadedAt
? new Date(
file.uploadedAt
).toLocaleString()
: "No Date"
}
</p>

<button

onClick={() => {

if (!pdfUrl) {

alert(
"S3 URL Missing"
);

return;

}

window.open(
pdfUrl,
"_blank"
);

}}

style={{

padding:
"10px 18px",

background:
"#0d6efd",

color:
"white",

border:
"none",

borderRadius:
"8px",

cursor:
"pointer"

}}

>

🔍 Open PDF

</button>

</div>

);

})}

</div>

</div>

);

}
