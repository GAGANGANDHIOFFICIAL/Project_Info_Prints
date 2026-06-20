import { useRef, useState } from "react"
import { Upload } from "lucide-react"

export default function UploadSection() {

const [file, setFile] = useState(null)
const [uploading, setUploading] = useState(false)
const [message, setMessage] = useState("")

const fileInputRef = useRef(null)

const handleFileChange = (e) => {
const selectedFile = e.target.files[0]

if (selectedFile) {
setFile(selectedFile)
}
}

const handleDrop = (e) => {
e.preventDefault()

const droppedFile = e.dataTransfer.files[0]

if (droppedFile) {
setFile(droppedFile)
}
}

const handleDragOver = (e) => {
e.preventDefault()
}

const uploadFile = async () => {

if (!file) {
alert("Select PDF first")
return
}

try {

setUploading(true)
setMessage("Uploading...")

const formData = new FormData()

formData.append(
"pdf",
file
)

formData.append(
"userId",
"123"
)

formData.append(
"username",
"gagan"
)

const response =
await fetch(
"http://13.207.2.19:5000/api/pdf/upload",
{
method: "POST",
body: formData
}
)

const data =
await response.json()

console.log(data)

if (data.success) {

setMessage(
`✅ Uploaded Successfully`
)

}
else {

setMessage(
"❌ Upload Failed"
)

}

}
catch (err) {

console.log(err)

setMessage(
"❌ Server Error"
)

}

finally {

setUploading(false)

}

}

return (

<div
className="min-h-screen flex items-center justify-center bg-black text-white"
>

<div
className="w-[600px] bg-zinc-900 p-10 rounded-xl"
>

<h1 className="text-4xl font-bold mb-8">
Upload PDF
</h1>

<div
onDrop={handleDrop}
onDragOver={handleDragOver}
onClick={() => fileInputRef.current.click()}
className="border-2 border-dashed border-gray-500 rounded-xl p-16 text-center cursor-pointer"
>

<Upload
size={50}
className="mx-auto mb-4"
/>

<p>
Drag PDF here
</p>

<p>
OR
</p>

<p>
Click to Browse
</p>

</div>

<input
type="file"
accept=".pdf"
hidden
ref={fileInputRef}
onChange={handleFileChange}
/>

{file && (

<div className="mt-6">

Selected:
<b>
{" "}
{file.name}
</b>

</div>

)}

<button
onClick={uploadFile}
disabled={uploading}
className="mt-6 bg-blue-600 px-8 py-3 rounded-lg"
>

{
uploading
?
"Uploading..."
:
"Upload PDF"
}

</button>

{
message
&&
(
<p className="mt-5">
{message}
</p>
)
}

</div>

</div>

)

}
