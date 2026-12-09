import { BrushCleaning } from 'lucide-react'

export default function ClearStorage() {
  function clearStorage() {
    localStorage.clear()
    window.location.reload()
  }

  return (
    <button
      type="button"
      className="btn btn-outline-secondary d-flex align-items-center justify-content-center p-0 rounded-2 shadow-sm"
      style={styles.button}
      aria-label="Clear storage"
      title="Clear storage"
      onClick={clearStorage}
    >
      <BrushCleaning size={20} />
    </button>
  )
}

const styles = {
  button: {
    width: '2.5rem',
    height: '2.5rem',
  },
} as const