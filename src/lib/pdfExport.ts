import { InvoiceData } from '../types'
import { formatCurrency, formatDate } from '../utils/format'

declare global {
  interface Window {
    jspdf?: {
      jsPDF: new () => JsPDFInstance
    }
  }
}

interface JsPDFInstance {
  text: (text: string, x: number, y: number) => void
  setFontSize: (size: number) => void
  setFont: (font: string, style?: string) => void
  line: (x1: number, y1: number, x2: number, y2: number) => void
  save: (filename: string) => void
  internal: {
    pageSize: {
      getWidth: () => number
      getHeight: () => number
    }
  }
}

let jsPDFLoaded = false

async function loadJsPDF(): Promise<boolean> {
  if (jsPDFLoaded && window.jspdf) {
    return true
  }

  return new Promise((resolve) => {
    const script = document.createElement('script')
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'
    script.onload = () => {
      jsPDFLoaded = true
      resolve(true)
    }
    script.onerror = () => {
      console.error('Failed to load jsPDF from CDN')
      resolve(false)
    }
    document.head.appendChild(script)
  })
}

export async function exportToPDF(data: InvoiceData): Promise<boolean> {
  const loaded = await loadJsPDF()
  
  if (!loaded || !window.jspdf) {
    console.warn('jsPDF not available, falling back to print')
    window.print()
    return false
  }

  try {
    const { jsPDF } = window.jspdf
    const doc = new jsPDF()
    const pageWidth = doc.internal.pageSize.getWidth()
    
    let yPos = 20

    // Title
    doc.setFontSize(24)
    doc.setFont('helvetica', 'bold')
    doc.text('INVOICE', 20, yPos)
    yPos += 15

    // From section
    doc.setFontSize(10)
    doc.setFont('helvetica', 'bold')
    doc.text('FROM:', 20, yPos)
    yPos += 6
    doc.setFont('helvetica', 'normal')
    doc.text(data.businessName || 'Your Business Name', 20, yPos)
    yPos += 10

    // Bill To section
    doc.setFont('helvetica', 'bold')
    doc.text('BILL TO:', 20, yPos)
    yPos += 6
    doc.setFont('helvetica', 'normal')
    doc.text(data.clientName || 'Client Name', 20, yPos)
    yPos += 15

    // Invoice details
    doc.setFont('helvetica', 'bold')
    doc.text('Invoice Number:', 20, yPos)
    doc.setFont('helvetica', 'normal')
    doc.text(data.invoiceNumber, 70, yPos)
    yPos += 6

    doc.setFont('helvetica', 'bold')
    doc.text('Date:', 20, yPos)
    doc.setFont('helvetica', 'normal')
    doc.text(formatDate(data.date), 70, yPos)
    yPos += 15

    // Table header
    doc.setFont('helvetica', 'bold')
    doc.text('Description', 20, yPos)
    doc.text('Qty', 120, yPos)
    doc.text('Rate', 145, yPos)
    doc.text('Amount', 170, yPos)
    yPos += 2
    doc.line(20, yPos, pageWidth - 20, yPos)
    yPos += 6

    // Items
    doc.setFont('helvetica', 'normal')
    let total = 0
    data.items.forEach(item => {
      const amount = item.quantity * item.rate
      total += amount

      doc.text(item.description.substring(0, 40), 20, yPos)
      doc.text(item.quantity.toString(), 120, yPos)
      doc.text(item.rate.toFixed(2), 145, yPos)
      doc.text(amount.toFixed(2), 170, yPos)
      yPos += 6
    })

    yPos += 5
    doc.line(20, yPos, pageWidth - 20, yPos)
    yPos += 8

    // Total
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(14)
    doc.text('TOTAL:', 145, yPos)
    doc.text(formatCurrency(total), 170, yPos)

    // Save
    doc.save(`${data.invoiceNumber}.pdf`)
    return true
  } catch (error) {
    console.error('Error generating PDF:', error)
    window.print()
    return false
  }
}
