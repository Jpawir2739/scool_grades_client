import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Button from './Button'

function Row({ label, value }) {
  return (
    <Stack direction="row" spacing={2} sx={{ justifyContent: 'space-between' }}>
      <Typography color="text.secondary">{label}</Typography>
      <Typography>{value || '—'}</Typography>
    </Stack>
  )
}

export default function StudentDetailsDialog({ student, onClose }) {
  return (
    <Dialog open={Boolean(student)} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>Карточка ученика</DialogTitle>
      <DialogContent>
        {student ? (
          <Stack spacing={1.5} sx={{ mt: 1 }}>
            <Row label="Фамилия" value={student.lastName} />
            <Row label="Имя" value={student.firstName} />
            <Row label="Класс" value={student.schoolClassName} />
            <Row label="Дата рождения" value={student.dateOfBirth} />
          </Stack>
        ) : null}
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose}>Закрыть</Button>
      </DialogActions>
    </Dialog>
  )
}
