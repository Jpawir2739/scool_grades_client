import { useEffect, useMemo, useState } from 'react'
import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { DataGrid } from '@mui/x-data-grid'
import { useDispatch, useSelector } from 'react-redux'
import Button from '../components/Button'
import ErrorMessage from '../components/ErrorMessage'
import Field from '../components/Field'
import Select from '../components/Select'
import Spinner from '../components/Spinner'
import StudentDetailsDialog from '../components/StudentDetailsDialog'
import {
  selectClassOptions,
  selectFilteredStudents,
  selectStudentsError,
  selectStudentsStatus,
} from '../store/selectors'
import { fetchStudents } from '../store/studentsSlice'
import { gridLocaleText } from '../gridLocale'
import { validateStudentFilters } from '../validation'

const columns = [
  { field: 'lastName', headerName: 'Фамилия', flex: 1, minWidth: 140 },
  { field: 'firstName', headerName: 'Имя', flex: 1, minWidth: 140 },
  { field: 'schoolClassName', headerName: 'Класс', width: 120 },
  { field: 'dateOfBirth', headerName: 'Дата рождения', width: 160 },
]

export default function StudentsPage() {
  const dispatch = useDispatch()
  const status = useSelector(selectStudentsStatus)
  const error = useSelector(selectStudentsError)
  const classOptions = useSelector(selectClassOptions)
  const [query, setQuery] = useState('')
  const [className, setClassName] = useState('')
  const [queryError, setQueryError] = useState('')
  const [selectedStudent, setSelectedStudent] = useState(null)
  const students = useSelector((state) => selectFilteredStudents(state, queryError ? '' : query, className))

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchStudents())
    }
  }, [dispatch, status])

  function onQueryChange(event) {
    const value = event.target.value
    setQuery(value)
    setQueryError(validateStudentFilters(value))
  }

  const gridRows = useMemo(() => students, [students])

  let tableBody
  if (status === 'failed') {
    tableBody = <ErrorMessage message={error || 'Не удалось загрузить учеников'} />
  } else if (status === 'succeeded') {
    tableBody = (
      <Paper elevation={0} sx={{ border: '1px solid rgba(31, 78, 121, 0.12)' }}>
        <DataGrid
          rows={gridRows}
          columns={columns}
          localeText={gridLocaleText}
          autoHeight
          disableRowSelectionOnClick
          pageSizeOptions={[5, 10, 25]}
          initialState={{
            pagination: { paginationModel: { pageSize: 10, page: 0 } },
            sorting: { sortModel: [{ field: 'lastName', sort: 'asc' }] },
          }}
          onRowClick={(params) => setSelectedStudent(params.row)}
          sx={{ cursor: 'pointer' }}
        />
      </Paper>
    )
  } else {
    tableBody = <Spinner size="page" />
  }

  return (
    <>
      <Typography variant="h1" sx={{ mb: 2 }}>Ученики</Typography>
      <Paper
        component="form"
        elevation={0}
        onSubmit={(event) => event.preventDefault()}
        sx={{ p: 2, mb: 2, border: '1px solid rgba(31, 78, 121, 0.12)' }}
      >
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ alignItems: { md: 'flex-start' } }}>
          <Box sx={{ flex: 1, minWidth: 180 }}>
            <Field
              label="Поиск"
              name="query"
              value={query}
              onChange={onQueryChange}
              error={queryError}
            />
          </Box>
          <Box sx={{ minWidth: 180 }}>
            <Select
              label="Класс"
              name="className"
              value={className}
              onChange={(event) => setClassName(event.target.value)}
              options={classOptions}
            />
          </Box>
          <Button
            variant="outlined"
            onClick={() => {
              setQuery('')
              setClassName('')
              setQueryError('')
            }}
            disabled={query === '' && className === ''}
          >
            Сбросить
          </Button>
          <Button onClick={() => dispatch(fetchStudents())} disabled={status === 'loading'}>
            Обновить
          </Button>
        </Stack>
      </Paper>
      {tableBody}
      <StudentDetailsDialog student={selectedStudent} onClose={() => setSelectedStudent(null)} />
    </>
  )
}
