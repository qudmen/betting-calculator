import { BrushCleaning } from 'lucide-react'

export const ClearStorageButtonTestId = 'clear-storage-button'
export const ClearStorageIconTestId = 'clear-storage-icon'

type ClearStorageProps = {
  onReload?: () => void
}

export default function ClearStorage(
  { onReload = () => window.location.reload() }: ClearStorageProps
) {
  function clearStorage() {
    localStorage.clear()
    onReload()
  }

  return (
    <button
      type="button"
      className="btn btn-outline-secondary d-flex align-items-center justify-content-center p-0 rounded-2 shadow-sm"
      style={styles.button}
      aria-label="Clear storage"
      title="Clear storage"
      onClick={clearStorage}
      data-testid={ClearStorageButtonTestId}
    >
      <BrushCleaning size={20} data-testid={ClearStorageIconTestId} />
    </button>
  )
}

const styles = {
  button: {
    width: '2.5rem',
    height: '2.5rem',
  },
} as const