import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { fetchStudents as fetchStudentsRequest } from '../api'

export const fetchStudents = createAsyncThunk(
  'students/fetchStudents',
  async (_, { rejectWithValue }) => {
    try {
      return await fetchStudentsRequest()
    } catch (error) {
      const message = error instanceof Error && error.message
        ? error.message
        : 'Не удалось загрузить учеников'
      return rejectWithValue(message)
    }
  },
)

const studentsSlice = createSlice({
  name: 'students',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchStudents.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload ?? []
        state.error = null
      })
      .addCase(fetchStudents.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || 'Не удалось загрузить учеников'
      })
  },
})

export default studentsSlice.reducer
