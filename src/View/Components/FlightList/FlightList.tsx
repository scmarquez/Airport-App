import React from 'react'
import { Flight } from '../../../Domain/Model/Flight/Flight'

type Header = { key: string; label: string }

interface GenericTableProps {
  headers?: Header[]
  data?: Record<string, any>[]
  // compatibilidad con uso previo
  flights?: Flight[]
}

const humanize = (key: string) => {
  const map: Record<string, string> = {
    flighId: 'ID',
    id: 'ID',
    origin: 'Origin',
    destination: 'Destination',
    departureDate: 'Departure',
    arrivalDate: 'Arrival'
  }
  return map[key] ?? key.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase())
}

const looksLikeDate = (v: any) => {
  if (v instanceof Date) return true
  if (typeof v !== 'string') return false
  // ISO-ish basic check
  return !Number.isNaN(Date.parse(v))
}

const formatValue = (v: any) => {
  if (v == null) return ''
  if (looksLikeDate(v)) return new Date(v).toLocaleString()
  if (typeof v === 'object') return JSON.stringify(v)
  return String(v)
}

const FlightList: React.FC<GenericTableProps> = ({ headers, data, flights }) => {
  const rows: Record<string, any>[] = flights ? flights as Record<string, any>[] : data ?? []

  const computedHeaders: Header[] =
    headers && headers.length > 0
      ? headers
      : rows.length > 0
        ? Object.keys(rows[0]).map(k => ({ key: k, label: humanize(k) }))
        : []

  return (
    <table
      style={{
        width: '100%',
        borderCollapse: 'collapse',
        boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
        background: 'white',
        color: '#2c3e50',
        borderRadius: '8px',
        overflow: 'hidden'
      }}
    >
      <thead style={{ background: '#e3f2fd', color: '#1976d2' }}>
        <tr>
          {computedHeaders.map(h => (
            <th key={h.key} style={{ padding: '1rem', borderBottom: '2px solid #dee2e6' }}>{h.label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, rowIndex) => (
          <tr key={row[computedHeaders[0]?.key] ?? rowIndex}
              style={{
                background: rowIndex % 2 === 0 ? '#ffffff' : '#f8f9fa',
                transition: 'background 0.2s'
              }}>
            {computedHeaders.map(h => (
              <td key={h.key} style={{ padding: '0.75rem', borderBottom: '1px solid #dee2e6' }}>
                {formatValue(row[h.key])}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default FlightList
