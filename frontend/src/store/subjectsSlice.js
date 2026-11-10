import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { fetchSubjects as fetchSubjectsRequest } from '../api'

export const fetchSubjects = createAsyncThunk(
  'subjects/fetchSubjects',
  async (_, { rejectWithValue }) => {
    try {
      return await fetchSubjectsRequest()
    } catch (error) {
      const message = error instanceof Error && error.message
        ? error.message
        : 'Не удалось загрузить предметы'
      return rejectWithValue(message)
    }
  },
)

const subjectsSlice = createSlice({
  name: 'subjects',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSubjects.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchSubjects.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload ?? []
        state.error = null
      })
      .addCase(fetchSubjects.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || 'Не удалось загрузить предметы'
      })
  },
})

export default subjectsSlice.reducer
