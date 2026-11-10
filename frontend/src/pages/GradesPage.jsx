import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Button from '../components/Button'
import ErrorMessage from '../components/ErrorMessage'
import Field from '../components/Field'
import Select from '../components/Select'
import Spinner from '../components/Spinner'
import { createGrade, deleteGrade, fetchGrades, updateGrade } from '../store/gradesSlice'
import {
  selectDeletingId,
  selectGrades,
  selectGradesActionError,
  selectGradesError,
  selectGradesStatus,
  selectIsLoading,
  selectSelectedGrade,
  selectStudentOptions,
  selectStudentsError,
  selectStudentsStatus,
  selectSubjectOptions,
  selectSubjectsError,
  selectSubjectsStatus,
} from '../store/selectors'
import { fetchStudents } from '../store/studentsSlice'
import { fetchSubjects } from '../store/subjectsSlice'

const GRADE_OPTIONS = [1, 2, 3, 4, 5].map((value) => ({
  value: String(value),
  label: String(value),
}))

function emptyForm() {
  return {
    studentId: '',
    subjectId: '',
    value: '5',
    gradeDate: new Date().toISOString().slice(0, 10),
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
  const isLoading = useSelector(selectIsLoading)
  const [selectedId, setSelectedId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const selectedGrade = useSelector((state) => selectSelectedGrade(state, selectedId))

  const studentId = form.studentId || studentOptions[0]?.value || ''
  const subjectId = form.subjectId || subjectOptions[0]?.value || ''
  const deletePending = deletingId != null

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
  }

  function selectRow(grade) {
    setSelectedId(grade.id)
    setForm({
      studentId: String(grade.studentId),
      subjectId: String(grade.subjectId),
      value: String(grade.value),
      gradeDate: grade.gradeDate,
      comment: grade.comment || '',
    })
  }

  async function onAdd() {
    const action = await dispatch(createGrade(toPayload({
      ...form,
      studentId,
      subjectId,
    })))
    if (createGrade.fulfilled.match(action)) {
      setSelectedId(action.payload.id)
    }
  }

  function onUpdate() {
    if (selectedId == null) {
      return
    }
    dispatch(updateGrade({
      id: selectedId,
      body: toPayload({ ...form, studentId, subjectId }),
    }))
  }

  async function onDelete() {
    if (selectedId == null) {
      return
    }
    const action = await dispatch(deleteGrade(selectedId))
    if (deleteGrade.fulfilled.match(action)) {
      setSelectedId(null)
      setForm(emptyForm())
    }
  }

  function onShowAll() {
    setSelectedId(null)
    dispatch(fetchGrades())
  }

  let gradesBody
  if (gradesStatus === 'failed') {
    gradesBody = <ErrorMessage message={gradesError || 'Не удалось загрузить отметки'} />
  } else if (gradesStatus === 'succeeded') {
    gradesBody = (
      <>
        <ErrorMessage message={actionError} />
        <table className="selectable">
        <thead>
          <tr>
            <th>Ученик</th>
            <th>Предмет</th>
            <th>Учитель</th>
            <th>Оценка</th>
            <th>Дата</th>
            <th>Комментарий</th>
          </tr>
        </thead>
        <tbody>
          {grades.length === 0 ? (
            <tr>
              <td colSpan={6}>Нет отметок</td>
            </tr>
          ) : grades.map((grade) => (
            <tr
              key={grade.id}
              className={selectedGrade?.id === grade.id ? 'selected' : undefined}
              onClick={() => selectRow(grade)}
            >
              <td>{grade.studentFullName}</td>
              <td>{grade.subjectName}</td>
              <td>{grade.teacherFullName}</td>
              <td>{grade.value}</td>
              <td>{grade.gradeDate}</td>
              <td>{grade.comment || ''}</td>
            </tr>
          ))}
        </tbody>
        </table>
      </>
    )
  } else {
    gradesBody = (
      <div className="spinner-wrap">
        <Spinner size="page" />
      </div>
    )
  }

  return (
    <>
      <h1>Журнал оценок</h1>

      {gradesStatus === 'succeeded' && studentsStatus === 'failed' ? (
        <ErrorMessage message={studentsError || 'Не удалось загрузить учеников'} />
      ) : null}
      {gradesStatus === 'succeeded' && subjectsStatus === 'failed' ? (
        <ErrorMessage message={subjectsError || 'Не удалось загрузить предметы'} />
      ) : null}

      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <Select
          label="Ученик"
          name="studentId"
          value={studentId}
          onChange={changeField}
          options={studentOptions}
        />
        <Select
          label="Предмет"
          name="subjectId"
          value={subjectId}
          onChange={changeField}
          options={subjectOptions}
        />
        <Select
          label="Оценка"
          name="value"
          value={form.value}
          onChange={changeField}
          options={GRADE_OPTIONS}
        />
        <Field
          label="Дата"
          name="gradeDate"
          type="date"
          value={form.gradeDate}
          onChange={changeField}
        />
        <Field
          className="comment"
          label="Комментарий"
          name="comment"
          value={form.comment}
          onChange={changeField}
        />
        <div className="actions">
          <Button
            onClick={onAdd}
            disabled={isLoading || deletePending || !studentId || !subjectId || !form.gradeDate}
          >
            Добавить
          </Button>
          <Button
            onClick={onUpdate}
            disabled={isLoading || deletePending || selectedId == null}
          >
            Обновить
          </Button>
          <Button onClick={onDelete} disabled={isLoading || selectedId == null} loading={deletePending}>
            Удалить
          </Button>
          <Button onClick={onShowAll} disabled={gradesStatus === 'loading' || deletePending}>
            Все отметки
          </Button>
        </div>
      </form>

      {gradesBody}
    </>
  )
}
