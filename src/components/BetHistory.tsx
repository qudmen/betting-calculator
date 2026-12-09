import BetHistoryItem from './BetHistoryItem'
import type { BetRecord } from '../types'

type BetHistoryProps = {
  records: BetRecord[]
  onClear: () => void
}

function BetHistory({ records, onClear }: BetHistoryProps) {
  const isDeleteButtonVisible = records.length > 0

  return (
    <>
      <div className="d-flex justify-content-between align-items-center gap-3 mb-4">
        <h3 className="mb-0 fw-semibold" style={styles.title}>
          Bet History
        </h3>
        {isDeleteButtonVisible && (
          <button
            type="button"
            className="btn btn-sm flex-shrink-0 fw-bold"
            style={styles.deleteButton}
            onClick={onClear}
          >
            X
          </button>
        )}
      </div>
      <div className="d-grid gap-3">
        {records.length === 0 ? (
          <p className="mb-0" style={styles.empty}>
            History is Empty.
          </p>
        ) : (
          records.map((record) => (
            <BetHistoryItem key={record.id} {...record} />
          ))
        )}
      </div>
    </>
  )
}

const styles = {
  title: {
    color: 'var(--text-primary)',
    fontSize: '1.15rem',
  },
  deleteButton: {
    color: 'var(--danger-text)',
    backgroundColor: 'var(--danger-bg)',
    borderColor: 'var(--danger-border)',
  },
  empty: {
    color: 'var(--text-muted)',
  },
} as const

export default BetHistory