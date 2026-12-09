type BetResultProps = {
  sum: number
  odd: number
}

function BetResult({ sum, odd }: BetResultProps) {
  const won = sum * odd
  const profit = won - sum

  return (
    <div className="d-grid gap-3">
      <div
        className="d-flex justify-content-between align-items-center rounded-2 p-3"
        style={styles.resultRow}
      >
        <p className="mb-0" style={styles.resultText}>Won:</p>
        <p className="mb-0 fw-bold" style={styles.resultValue}>{won.toFixed(2)}</p>
      </div>
      <div
        className="d-flex justify-content-between align-items-center rounded-2 p-3"
        style={styles.resultRow}
      >
        <p className="mb-0" style={styles.resultText}>Profit:</p>
        <p className="mb-0 fw-bold" style={styles.resultValue}>{profit.toFixed(2)}</p>
      </div>
    </div>
  )
}

const styles = {
  resultRow: {
    color: 'var(--text-result)',
    backgroundColor: 'var(--surface-muted)',
    gap: '0.75rem',
  },
  resultText: {
    color: 'var(--text-result)',
  },
  resultValue: {
    color: 'var(--accent-soft)',
  },
} as const

export default BetResult