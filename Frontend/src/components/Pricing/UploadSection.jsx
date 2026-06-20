import { useRef, useState } from 'react'
import { Upload } from 'lucide-react'

export default function UploadSection() {
  const [file, setFile] = useState(null)
  const [uploading, setUploading] = useState(false)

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
    if (!file) return

    try {
      setUploading(true)

      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch('http://localhost:5000/upload', {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      console.log('Upload Success:', data)
      alert('File uploaded successfully!')
    } catch (error) {
      console.error('Upload Error:', error)
      alert('Upload failed')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
      <h3 className="mb-6 flex items-center gap-2 text-2xl font-bold">
        <Upload className="h-6 w-6 text-brand-700" />
        Upload File
      </h3>

      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
        onChange={handleFileChange}
      />

      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onClick={() => fileInputRef.current?.click()}
        className="flex h-48 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 transition hover:border-orange-400 hover:bg-orange-50"
      >
        <Upload className="mb-4 h-10 w-10 text-gray-400" />

        {file ? (
          <>
            <p className="font-semibold text-green-600">
              {file.name}
            </p>

            <p className="mt-1 text-sm text-gray-500">
              {(file.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </>
        ) : (
          <>
            <p className="font-semibold">
              Drag & drop your file here, or{' '}
              <span className="text-orange-500">browse</span>
            </p>

            <p className="mt-1 text-sm text-gray-500">
              PDF, DOC, DOCX, PNG, JPG — Max 100 MB
            </p>
          </>
        )}
      </div>

      <button
        onClick={uploadFile}
        disabled={!file || uploading}
        className="mt-4 w-full rounded-xl bg-orange-500 py-3 font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {uploading ? 'Uploading...' : 'Upload File'}
      </button>
    </div>
  )
}