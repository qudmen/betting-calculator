import { useState, useEffect } from 'react'
import { Col, Row } from 'react-bootstrap'
import BetResult from './BetResult'
import type { BetRecord } from '../types'

type BetFormProps = {
  onAddRecord: (record: BetRecord) => void
}

function BetForm({ onAddRecord }: BetFormProps) {
  const [sum, setSum] = useState('')
  const [odd, setOdd] = useState('')
  const [type, setType] = useState('')
  const [submitted, setSubmitted] = useState<{
    sum: number
    odd: number
  } | null>(null)
  const [isOpenSum, setIsOpenSum] = useState(false)
  const [isOpenOdd, setIsOpenOdd] = useState(false)
  const [isOpenType, setIsOpenType] = useState(false)

  useEffect(() => {
    const savedSum = localStorage.getItem('sum')
    const savedOdd = localStorage.getItem('odd')

    if (
      savedSum === null || savedSum.trim() === '' ||
      savedOdd === null || savedOdd.trim() === ''
    ) {
      return
    }

    setSubmitted({
      sum: Number(savedSum),
      odd: Number(savedOdd),
    })
  }, [])

  const calculate = () => {
    const sumInvalid = Number(sum) < 1 || Number(sum) > 100000
    const oddInvalid = Number(odd) < 1.01 || Number(odd) > 1000
    const typeInvalid = type === '' || type === 'None'

    setIsOpenSum(sumInvalid)
    setIsOpenOdd(oddInvalid)
    setIsOpenType(typeInvalid)

    if (sumInvalid || oddInvalid || typeInvalid) {
      setSubmitted(null)
      return
    }

    setSubmitted({
      sum: Number(sum),
      odd: Number(odd),
    })
    const won = Number(sum) * Number(odd)
    const profit = won - Number(sum)
    localStorage.setItem('sum', sum)
    localStorage.setItem('odd', odd)

    const record: BetRecord = {
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      sum: Number(sum),
      odd: Number(odd),
      type: type,
      won: won,
      profit: profit,
    }
    onAddRecord(record)
  }

  return (
    <section
      className="d-flex justify-content-center align-items-center min-vh-100 p-4 p-sm-5"
      style={styles.container}
    >
      <div className="w-100 rounded-4 border shadow" style={styles.form}>
        <h3 className="fw-bold mb-4" style={styles.title}>
          Bet Calculator
        </h3>

        <Row className="g-4 gx-lg-5">
          <Col xs={12} lg={7} className="min-w-0">
            <div className="d-flex flex-column gap-3 pb-3">
              <div>
                <label htmlFor="sum" className="form-label fw-semibold" style={styles.label}>
                  Sum:
                </label>
                <input
                  type="number"
                  id="sum"
                  className="form-control"
                  style={styles.control}
                  placeholder="Enter sum"
                  value={sum}
                  onChange={(event) => setSum(event.target.value)}
                />
                <p className={`small mb-0 mt-1 ${isOpenSum ? 'text-danger' : 'd-none'}`}>
                  Please enter sum 1-100000
                </p>
              </div>

              <div>
                <label htmlFor="odd" className="form-label fw-semibold" style={styles.label}>
                  Odd:
                </label>
                <input
                  type="number"
                  id="odd"
                  className="form-control"
                  style={styles.control}
                  placeholder="Enter odd"
                  value={odd}
                  onChange={(event) => setOdd(event.target.value)}
                />
                <p className={`small mb-0 mt-1 ${isOpenOdd ? 'text-danger' : 'd-none'}`}>
                  Please enter odd 1.01-1000
                </p>
              </div>

              <div>
                <label htmlFor="type" className="form-label fw-semibold" style={styles.label}>
                  Type:
                </label>
                <select
                  id="type"
                  className="form-select"
                  style={styles.control}
                  value={type}
                  onChange={(event) => setType(event.target.value)}
                >
                  <option value="None">Choose Option</option>
                  <option value="Football">Football</option>
                  <option value="Basketball">Basketball</option>
                  <option value="Tennis">Tennis</option>
                  <option value="Slots">Slots</option>
                  <option value="Poker">Poker</option>
                  <option value="Roulette">Roulette</option>
                </select>
                <p className={`small mb-0 mt-1 ${isOpenType ? 'text-danger' : 'd-none'}`}>
                  Please choose type
                </p>
              </div>
            </div>
          </Col>

          <Col xs={12} lg={5} className="min-w-0 pt-1">
            {submitted && (
              <BetResult sum={submitted.sum} odd={submitted.odd} />
            )}
          </Col>
        </Row>

        <div className="d-flex justify-content-end mt-4 w-100">
          <button
            type="button"
            className="btn fw-bold px-3"
            style={styles.submitButton}
            onClick={calculate}
          >
            Calculate
          </button>
        </div>
      </div>
    </section>
  )
}

const styles = {
  container: {
    backgroundColor: 'var(--bg-page)',
    minHeight: '100vh',
  },
  form: {
    maxWidth: '36rem',
    padding: '1.75rem',
    backgroundColor: 'var(--surface)',
    borderColor: 'var(--border)',
    boxShadow: 'var(--shadow-md)',
  },
  title: {
    color: 'var(--text-heading)',
    fontSize: '1.65rem',
    margin: 0,
  },
  label: {
    color: 'var(--text-label)',
    fontSize: '0.9rem',
  },
  control: {
    minHeight: '2.75rem',
    color: 'var(--text-primary)',
    backgroundColor: 'var(--bg-input)',
    borderColor: 'var(--border-input)',
  },
  submitButton: {
    minHeight: '2.75rem',
    color: '#fff',
    backgroundColor: 'var(--accent)',
    borderColor: 'var(--accent)',
  },
} as const

export default BetForm