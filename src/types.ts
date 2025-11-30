export interface InvoiceItem {
  id: string
  description: string
  quantity: number
  rate: number
}

export interface InvoiceData {
  businessName: string
  clientName: string
  invoiceNumber: string
  date: string
  items: InvoiceItem[]
}

export interface ValidationError {
  field: string
  message: string
}
