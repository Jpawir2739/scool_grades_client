import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import Stack from '@mui/material/Stack'
import Button from './Button'
import ErrorMessage from './ErrorMessage'
import Field from './Field'
import Select from './Select'

const GRADE_OPTIONS = [1, 2, 3, 4, 5].map((value) => ({
  value: String(value),
  label: String(value),
}))

export default function GradeFormDialog({
  open,
  title,
  form,
  errors,
  actionError,
  studentOptions,
  subjectOptions,
  saving,
  onChange,
  onClose,
  onSubmit,
}) {
  return (
    <Dialog open={open} onClose={saving ? undefined : onClose} fullWidth maxWidth="sm">
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
        <ErrorMessage message={actionError} />
        <Stack spacing={1.5} sx={{ mt: 1 }}>
          <Select
            label="Ученик"
            name="studentId"
            value={form.studentId}
            onChange={onChange}
            options={studentOptions}
            error={errors.studentId}
            emptyLabel="Выберите ученика"
          />
          <Select
            label="Предмет"
            name="subjectId"
            value={form.subjectId}
            onChange={onChange}
            options={subjectOptions}
            error={errors.subjectId}
            emptyLabel="Выберите предмет"
          />
          <Select
            label="Оценка"
            name="value"
            value={form.value}
            onChange={onChange}
            options={GRADE_OPTIONS}
            error={errors.value}
          />
          <Field
            label="Дата"
            name="gradeDate"
            type="date"
            value={form.gradeDate}
            onChange={onChange}
            error={errors.gradeDate}
          />
          <Field
            label="Комментарий"
            name="comment"
            value={form.comment}
            onChange={onChange}
            error={errors.comment}
            multiline
            minRows={2}
            inputProps={{ maxLength: 200 }}
          />
        </Stack>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button variant="text" onClick={onClose} disabled={saving}>
          Отмена
        </Button>
        <Button onClick={onSubmit} loading={saving}>
          Сохранить
        </Button>
      </DialogActions>
    </Dialog>
  )
}
