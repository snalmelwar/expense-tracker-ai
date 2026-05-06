import { useState } from "react"
import { useUploadPDF } from "../../hooks/useExpenseMutations"
import Modal from "../ui/Modal"
import Button from "../ui/Button"
import { ExpenseResponse } from "../../types/expense"

export interface UploadPDFModalProps {
  onExtracted: (expenses: ExpenseResponse[]) => void
}
const UploadPDFModal = ({onExtracted}: UploadPDFModalProps) => {
    const [selectedFile, setSelectedFile] = useState<File | null>(null)
    const uploadPDF = useUploadPDF()

    const onUpload = async () => {
    if (!selectedFile) return
    try {
       const result = await uploadPDF.mutateAsync(selectedFile)
       onExtracted(result as ExpenseResponse[])
      setSelectedFile(null)

    } catch (error) {}
  }
  return (
    <div>
       <h3>Upload Pdf</h3>
      <div className="flex flex-col gap-4">

        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
          <input
            type="file"
            accept=".pdf"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) setSelectedFile(file)
            }}
            className="hidden"
            id="pdf-upload"
          />
          <label
            htmlFor="pdf-upload"
            className="cursor-pointer text-blue-500 hover:text-blue-700 font-medium"
          >
            Click to select PDF
          </label>
        </div>

        {selectedFile
          ? <p className="text-sm text-gray-600">📄 {selectedFile.name}</p>
          : <p className="text-sm text-gray-400">No file selected</p>
        }

        <div className="flex justify-end gap-2">
          <Button
            type="button"
            variant="primary"
            isLoading={uploadPDF.isPending}
            onClick={onUpload}
            disabled={!selectedFile}
          >
            Upload
          </Button>
        </div>
        <div className="flex justify-end gap-2">
        </div>
        </div>

    </div>
   
  )
}

export default UploadPDFModal
