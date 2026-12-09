import { Stack } from 'react-bootstrap'
import ClearStorage from './buttons/ClearStorage'
import ThemeSwitch from './buttons/ThemeSwitch'

export default function FloatingButtons() {
  return (
    <aside style={styles.floatingButtons}>
      <Stack direction="horizontal" gap={2}>
        <ClearStorage />
        <ThemeSwitch />
      </Stack>
    </aside>
  )
}

const styles = {
  floatingButtons: {
    position: 'fixed',
    top: '1rem',
    right: '1rem',
    zIndex: 10,
  },
} as const