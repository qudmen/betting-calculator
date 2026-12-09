import { useEffect, useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import BetForm from './BetForm'
import BetHistory from './BetHistory'
import FloatingButtons from './widgets/FloatingButtons'
import type { BetRecord } from '../types'

function App() {
  const [records, setRecords] = useState<BetRecord[]>(() => {
    const savedRecords = localStorage.getItem('records')
    const parsedRecords = savedRecords
      ? JSON.parse(savedRecords) as (BetRecord | null)[]
      : []
    return parsedRecords.filter((record) => record !== null).slice(0, 5)
  })

  useEffect(() => {
    localStorage.setItem('records', JSON.stringify(records))
  }, [records])

  function handleAddRecord(record: BetRecord) {
    setRecords((previousRecords) => [record, ...previousRecords].slice(0, 5))
  }

  function handleClearRecords() {
    setRecords([])
  }

  return (
    <>
      <FloatingButtons />
      <Row className="g-0 min-vh-100" style={styles.appMain}>
        <Col
          xs={12}
          md="auto"
          className="order-2 order-md-1 border-top border-md-0 border-md-end"
          style={styles.history}
        >
          <BetHistory records={records} onClear={handleClearRecords} />
        </Col>
        <Col xs={12} md className="order-1 order-md-2 min-w-0" style={styles.calculator}>
          <BetForm onAddRecord={handleAddRecord} />
        </Col>
      </Row>
    </>
  )
}

const styles = {
  appMain: {
    position: 'relative',
  },
  history: {
    minWidth: 0,
    padding: '1.5rem 1.25rem',
    backgroundColor: 'var(--bg-sidebar)',
    borderColor: 'var(--border-strong)',
    width: '18rem',
    maxWidth: '100%',
  },
  calculator: {
    minWidth: 0,
  },
} as const

export default App