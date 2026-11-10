import { createSelector } from '@reduxjs/toolkit'

export const selectGrades = (state) => state.grades.items

export const selectGradesStatus = (state) => state.grades.status

export const selectGradesError = (state) => state.grades.error

export const selectGradesActionError = (state) => state.grades.actionError

export const selectDeletingId = (state) => state.grades.deletingId

export const selectStudents = (state) => state.students.items

export const selectStudentsStatus = (state) => state.students.status

export const selectStudentsError = (state) => state.students.error

export const selectSubjects = (state) => state.subjects.items

export const selectSubjectsStatus = (state) => state.subjects.status

export const selectSubjectsError = (state) => state.subjects.error

export const selectSelectedGrade = createSelector(
  [selectGrades, (_state, id) => id],
  (grades, id) => grades.find((grade) => grade.id === id) ?? null,
)

export const selectStudentOptions = createSelector(
  [selectStudents],
  (students) => students.map((student) => ({
    value: String(student.id),
    label: `${student.lastName} ${student.firstName}`,
  })),
)

export const selectSubjectOptions = createSelector(
  [selectSubjects],
  (subjects) => subjects.map((subject) => ({
    value: String(subject.id),
    label: subject.name,
  })),
)

export const selectClassOptions = createSelector(
  [selectStudents],
  (students) => {
    const names = []
    for (const student of students) {
      if (student.schoolClassName && !names.includes(student.schoolClassName)) {
        names.push(student.schoolClassName)
      }
    }
    names.sort((a, b) => a.localeCompare(b, 'ru'))
    return [
      { value: '', label: 'Все классы' },
      ...names.map((name) => ({ value: name, label: name })),
    ]
  },
)

export const selectFilteredStudents = createSelector(
  [
    selectStudents,
    (_state, query) => query.trim().toLowerCase(),
    (_state, _query, className) => className,
  ],
  (students, query, className) => students.filter((student) => {
    if (className && student.schoolClassName !== className) {
      return false
    }
    if (!query) {
      return true
    }
    const name = `${student.lastName} ${student.firstName}`.toLowerCase()
    return name.includes(query)
  }),
)

export const selectIsLoading = createSelector(
  [selectGradesStatus, selectStudentsStatus, selectSubjectsStatus],
  (gradesStatus, studentsStatus, subjectsStatus) =>
    gradesStatus === 'loading' || studentsStatus === 'loading' || subjectsStatus === 'loading',
)
