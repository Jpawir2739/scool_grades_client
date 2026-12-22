import { useEffect, useMemo, useState } from 'react'
import AddIcon from '@mui/icons-material/Add'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { DataGrid, GridActionsCellItem } from '@mui/x-data-grid'
import { useDispatch, useSelector } from 'react-redux'
import Button from '../components/Button'
import ConfirmDialog from '../components/ConfirmDialog'
import ErrorMessage from '../components/ErrorMessage'
import GradeFormDialog from '../components/GradeFormDialog'
import Spinner from '../components/Spinner'
import { createGrade, deleteGrade, fetchGrades, updateGrade } from '../store/gradesSlice'
import {
  selectDeletingId,
  selectGrades,
  selectGradesActionError,
  selectGradesError,
  selectGradesStatus,
  selectStudentOptions,
  selectStudentsError,
  selectStudentsStatus,
  selectSubjectOptions,
  selectSubjectsError,
  selectSubjectsStatus,
} from '../store/selectors'
import { fetchStudents } from '../store/studentsSlice'
import { fetchSubjects } from '../store/subjectsSlice'
import { gridLocaleText } from '../gridLocale'
import { hasErrors, validateGradeForm } from '../validation'

function todayLocal() {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

function emptyForm() {
  return {
    studentId: '',
    subjectId: '',
    value: '5',
    gradeDate: todayLocal(),
    comment: '',
  }
}

function toPayload(form) {
  return {
    studentId: Number(form.studentId),
    subjectId: Number(form.subjectId),
    value: Number(form.value),
    gradeDate: form.gradeDate,
    comment: form.comment.trim() ? form.comment.trim() : null,
  }
}

export default function GradesPage() {
  const dispatch = useDispatch()
  const grades = useSelector(selectGrades)
  const gradesStatus = useSelector(selectGradesStatus)
  const gradesError = useSelector(selectGradesError)
  const actionError = useSelector(selectGradesActionError)
  const studentsStatus = useSelector(selectStudentsStatus)
  const studentsError = useSelector(selectStudentsError)
  const subjectsStatus = useSelector(selectSubjectsStatus)
  const subjectsError = useSelector(selectSubjectsError)
  const studentOptions = useSelector(selectStudentOptions)
  const subjectOptions = useSelector(selectSubjectOptions)
  const deletingId = useSelector(selectDeletingId)
  const [form, setForm] = useState(emptyForm)
  const [formErrors, setFormErrors] = useState({})
  const [dialogMode, setDialogMode] = useState(null)
  const [editingId, setEditingId] = useState(null)
  const [pendingDelete, setPendingDelete] = useState(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (gradesStatus === 'idle') {
      dispatch(fetchGrades())
    }
    if (studentsStatus === 'idle') {
      dispatch(fetchStudents())
    }
    if (subjectsStatus === 'idle') {
      dispatch(fetchSubjects())
    }
  }, [dispatch, gradesStatus, studentsStatus, subjectsStatus])

  function changeField(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setFormErrors((current) => {
      if (!current[name]) {
        return current
      }
      const next = { ...current }
      delete next[name]
      return next
    })
  }

  function openCreate() {
    setDialogMode('create')
    setEditingId(null)
    setForm(emptyForm())
    setFormErrors({})
  }

  function openEdit(grade) {
    setDialogMode('edit')
    setEditingId(grade.id)
    setForm({
      studentId: String(grade.studentId),
      subjectId: String(grade.subjectId),
      value: String(grade.value),
      gradeDate: grade.gradeDate,
      comment: grade.comment || '',
    })
    setFormErrors({})
  }

  function closeForm() {
    if (saving) {
      return
    }
    setDialogMode(null)
    setEditingId(null)
    setFormErrors({})
  }

  async function onSave() {
    const nextErrors = validateGradeForm(form)
    setFormErrors(nextErrors)
    if (hasErrors(nextErrors)) {
      return
    }
    setSaving(true)
    const payload = toPayload(form)
    const action = dialogMode === 'edit'
      ? await dispatch(updateGrade({ id: editingId, body: payload }))
      : await dispatch(createGrade(payload))
    setSaving(false)
    if (createGrade.fulfilled.match(action) || updateGrade.fulfilled.match(action)) {
      setDialogMode(null)
      setEditingId(null)
    }
  }

  async function onConfirmDelete() {
    if (pendingDelete == null) {
      return
    }
    const action = await dispatch(deleteGrade(pendingDelete.id))
    if (deleteGrade.fulfilled.match(action)) {
      setPendingDelete(null)
    }
  }

  const columns = useMemo(() => [
    { field: 'studentFullName', headerName: 'Ученик', flex: 1.2, minWidth: 160 },
    { field: 'subjectName', headerName: 'Предмет', flex: 1, minWidth: 130 },
    { field: 'teacherFullName', headerName: 'Учитель', flex: 1, minWidth: 140 },
    { field: 'value', headerName: 'Оценка', width: 100 },
    { field: 'gradeDate', headerName: 'Дата', width: 130 },
    { field: 'comment', headerName: 'Комментарий', flex: 1.2, minWidth: 160 },
    {
      field: 'actions',
      type: 'actions',
      headerName: 'Действия',
      width: 110,
      getActions: ({ row }) => [
        <GridActionsCellItem
          key="edit"
          icon={<EditIcon />}
          label="Изменить"
          onClick={() => openEdit(row)}
        />,
        <GridActionsCellItem
          key="delete"
          icon={<DeleteIcon />}
          label="Удалить"
          onClick={() => setPendingDelete(row)}
        />,
      ],
    },
  ], [])

  let body
  if (gradesStatus === 'failed') {
    body = <ErrorMessage message={gradesError || 'Не удалось загрузить отметки'} />
  } else if (gradesStatus === 'succeeded') {
    body = (
      <Paper elevation={0} sx={{ border: '1px solid rgba(31, 78, 121, 0.12)' }}>
        <DataGrid
          rows={grades}
          columns={columns}
          localeText={gridLocaleText}
          autoHeight
          disableRowSelectionOnClick
          pageSizeOptions={[5, 10, 25]}
          initialState={{ pagination: { paginationModel: { pageSize: 10, page: 0 } } }}
          onRowClick={(params) => openEdit(params.row)}
          sx={{ cursor: 'pointer' }}
        />
      </Paper>
    )
  } else {
    body = <Spinner size="page" />
  }

  return (
    <>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{ mb: 2, alignItems: { sm: 'center' }, justifyContent: 'space-between' }}
      >
        <Typography variant="h1">Журнал оценок</Typography>
        <Stack direction="row" spacing={1}>
          <Button startIcon={<AddIcon />} onClick={openCreate} disabled={gradesStatus !== 'succeeded'}>
            Добавить
          </Button>
          <Button
            variant="outlined"
            onClick={() => dispatch(fetchGrades())}
            disabled={gradesStatus === 'loading'}
          >
            Обновить
          </Button>
        </Stack>
      </Stack>

      {gradesStatus === 'succeeded' && studentsStatus === 'failed' ? (
        <ErrorMessage message={studentsError || 'Не удалось загрузить учеников'} />
      ) : null}
      {gradesStatus === 'succeeded' && subjectsStatus === 'failed' ? (
        <ErrorMessage message={subjectsError || 'Не удалось загрузить предметы'} />
      ) : null}
      {gradesStatus === 'succeeded' ? <ErrorMessage message={actionError} /> : null}

      {body}

      <GradeFormDialog
        open={dialogMode != null}
        title={dialogMode === 'edit' ? 'Изменить отметку' : 'Новая отметка'}
        form={form}
        errors={formErrors}
        actionError={dialogMode ? actionError : null}
        studentOptions={studentOptions}
        subjectOptions={subjectOptions}
        saving={saving}
        onChange={changeField}
        onClose={closeForm}
        onSubmit={onSave}
      />

      <ConfirmDialog
        open={pendingDelete != null}
        title="Удалить отметку?"
        text={pendingDelete
          ? `${pendingDelete.studentFullName}: ${pendingDelete.subjectName}, оценка ${pendingDelete.value}`
          : ''}
        loading={deletingId != null}
        onClose={() => {
          if (deletingId == null) {
            setPendingDelete(null)
          }
        }}
        onConfirm={onConfirmDelete}
      />
    </>
  )
}
