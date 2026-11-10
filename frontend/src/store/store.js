import { configureStore } from '@reduxjs/toolkit'
import gradesReducer from './gradesSlice'
import studentsReducer from './studentsSlice'
import subjectsReducer from './subjectsSlice'

export const store = configureStore({
  reducer: {
    grades: gradesReducer,
    students: studentsReducer,
    subjects: subjectsReducer,
  },
})
