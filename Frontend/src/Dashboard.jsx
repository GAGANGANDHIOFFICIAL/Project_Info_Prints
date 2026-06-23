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

const res = await axios.get(
"http://13.207.2.19:5000/api/pdf/dashboard/123"
);

console.log(res.data);

setFiles(res?.data?.files || []);

} catch (err) {

console.log(err);

} finally {

setLoading(false);

}
};

if (loading) {
return <h2>Loading...</h2>;
}

return (

<div
style={{
padding:"40px",
background:"#f5f5f5",
minHeight:"100vh"
}}
>

<h1>📂 Dashboard</h1>

<h3>Total Uploads: {files.length}</h3>

<div
style={{
display:"grid",
gridTemplateColumns:
"repeat(auto-fill,minmax(320px,1fr))",
gap:"20px"
}}
>

{files.map((file)=>(

<div
key={file._id}
style={{
background:"white",
padding:"20px",
borderRadius:"10px"
}}
>

<h3>📄 {file.fileName}</h3>

<p>👤 {file.username}</p>

<p>
📅 {
file.uploadedAt
? new Date(file.uploadedAt).toLocaleString()
: "-"
}
</p>

<button
style={{
padding:"10px",
background:"#0d6efd",
color:"white",
border:"none",
cursor:"pointer"
}}
onClick={() => {

if (!file.fileUrl) {

alert("PDF URL Missing");

return;

}

window.open(
file.fileUrl,
"_blank"
);

}}
>

🔍 Open PDF

</button>

</div>

))}

</div>

</div>

);

}
