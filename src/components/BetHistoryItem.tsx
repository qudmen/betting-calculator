import type { BetRecord } from '../types'

function BetHistoryItem(record: BetRecord) {
  return (
    <div
      className="rounded-2 border shadow-sm p-3 min-w-0"
      style={styles.item}
    >
      {Object.entries(record).map(([name, value]) => (
        <p key={name} className="mb-0 py-1 small" style={styles.detail}>
          {name}: {value}
        </p>
      ))}
    </div>
  )
}

const styles = {
  item: {
    overflowWrap: 'anywhere',
    backgroundColor: 'var(--surface)',
    borderColor: 'var(--border)',
    boxShadow: 'var(--shadow-sm)',
  },
  detail: {
    color: 'var(--text-secondary)',
    fontSize: '0.85rem',
  },
} as const

export default BetHistoryItem