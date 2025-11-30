import { useState } from 'react'
import Header from './components/Header'
import InvoiceEditor from './components/InvoiceEditor'
import InvoicePreview from './components/InvoicePreview'
import Toast from './components/Toast'
import { useInvoice } from './hooks/useInvoice'
import { InvoiceData } from './types'
import { exportToPDF } from './lib/pdfExport'

function App() {
  const [previewData, setPreviewData] = useState<InvoiceData | null>(null)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null)
  const invoice = useInvoice()

  const handlePreview = (data: InvoiceData) => {
    setPreviewData(data)
  }

  const handleDownload = async (data: InvoiceData) => {
    const success = await exportToPDF(data)
    if (success) {
      setToast({ message: 'PDF downloaded successfully!', type: 'success' })
    } else {
      setToast({ message: 'PDF generation failed. Print dialog opened instead.', type: 'info' })
    }
  }

  const handleClosePreview = () => {
    setPreviewData(null)
  }

  const handleCloseToast = () => {
    setToast(null)
  }

  return (
    <div className="min-h-screen bg-gray-50 print:bg-white">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 print:hidden">
        <InvoiceEditor 
          {...invoice}
          onPreview={handlePreview} 
          onDownload={handleDownload}
        />
      </main>

      {previewData && (
        <InvoicePreview data={previewData} onClose={handleClosePreview} />
      )}

      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type}
          onClose={handleCloseToast}
        />
      )}
    </div>
  )
}

export default App
