import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  constructSortFn,
  createColumnHelper,
  createSortedRowModel,
  rowSortingFeature,
  tableFeatures,
  useTable,
} from '@tanstack/react-table'
import Button from '../components/Button'
import ErrorMessage from '../components/ErrorMessage'
import Field from '../components/Field'
import Select from '../components/Select'
import Spinner from '../components/Spinner'
import {
  selectClassOptions,
  selectFilteredStudents,
  selectStudentsError,
  selectStudentsStatus,
} from '../store/selectors'
import { fetchStudents } from '../store/studentsSlice'

const features = tableFeatures({
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
})

const sortRu = constructSortFn({
  resolveDataValue: (value) => (value == null ? '' : String(value)),
  sort: (a, b) => a.localeCompare(b, 'ru', { numeric: true }),
})

const columnHelper = createColumnHelper()

const columns = columnHelper.columns([
  columnHelper.accessor('lastName', { header: 'Фамилия', sortFn: sortRu }),
  columnHelper.accessor('firstName', { header: 'Имя', sortFn: sortRu }),
  columnHelper.accessor('schoolClassName', {
    header: 'Класс',
    sortFn: sortRu,
    cell: (info) => info.getValue() || '',
  }),
  columnHelper.accessor('dateOfBirth', {
    header: 'Дата рождения',
    sortFn: sortRu,
    cell: (info) => info.getValue() || '',
  }),
])

export default function StudentsPage() {
  const dispatch = useDispatch()
  const status = useSelector(selectStudentsStatus)
  const error = useSelector(selectStudentsError)
  const classOptions = useSelector(selectClassOptions)
  const [query, setQuery] = useState('')
  const [className, setClassName] = useState('')
  const [sorting, setSorting] = useState([])
  const students = useSelector((state) => selectFilteredStudents(state, query, className))

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchStudents())
    }
  }, [dispatch, status])

  const table = useTable({
    features,
    columns,
    data: students,
    getRowId: (row) => String(row.id),
    state: { sorting },
    onSortingChange: setSorting,
  })

  let tableBody
  if (status === 'failed') {
    tableBody = <ErrorMessage message={error || 'Не удалось загрузить учеников'} />
  } else if (status === 'succeeded') {
    const rows = table.getRowModel().rows
    tableBody = (
      <table>
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                const sorted = header.column.getIsSorted()
                const mark = sorted === 'asc' ? ' ↑' : sorted === 'desc' ? ' ↓' : ''
                return (
                  <th
                    key={header.id}
                    className={header.column.getCanSort() ? 'sortable' : undefined}
                    onClick={header.column.getToggleSortingHandler()}
                  >
                    {header.isPlaceholder ? null : <table.FlexRender header={header} />}
                    {mark}
                  </th>
                )
              })}
            </tr>
          ))}
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length}>Ничего не найдено</td>
            </tr>
          ) : rows.map((row) => (
            <tr key={row.id}>
              {row.getAllCells().map((cell) => (
                <td key={cell.id}>
                  <table.FlexRender cell={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    )
  } else {
    tableBody = (
      <div className="spinner-wrap">
        <Spinner size="page" />
      </div>
    )
  }

  return (
    <>
      <h1>Ученики</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <Field
          label="Поиск"
          name="query"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <Select
          label="Класс"
          name="className"
          value={className}
          onChange={(event) => setClassName(event.target.value)}
          options={classOptions}
        />
        <Button
          onClick={() => {
            setQuery('')
            setClassName('')
          }}
          disabled={query === '' && className === ''}
        >
          Сбросить
        </Button>
        <Button onClick={() => dispatch(fetchStudents())} disabled={status === 'loading'}>
          Обновить
        </Button>
      </form>
      {tableBody}
    </>
  )
}
