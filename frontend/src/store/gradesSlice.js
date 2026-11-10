import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import {
  createGrade as createGradeRequest,
  deleteGrade as deleteGradeRequest,
  fetchGrades as fetchGradesRequest,
  updateGrade as updateGradeRequest,
} from '../api'

function errorText(error, fallback) {
  return error instanceof Error && error.message ? error.message : fallback
}

export const fetchGrades = createAsyncThunk(
  'grades/fetchGrades',
  async (_, { rejectWithValue }) => {
    try {
      return await fetchGradesRequest()
    } catch (error) {
      return rejectWithValue(errorText(error, 'Не удалось загрузить отметки'))
    }
  },
)

export const createGrade = createAsyncThunk(
  'grades/createGrade',
  async (body, { rejectWithValue }) => {
    try {
      return await createGradeRequest(body)
    } catch (error) {
      return rejectWithValue(errorText(error, 'Не удалось добавить отметку'))
    }
  },
)

export const updateGrade = createAsyncThunk(
  'grades/updateGrade',
  async ({ id, body }, { rejectWithValue }) => {
    try {
      return await updateGradeRequest(id, body)
    } catch (error) {
      return rejectWithValue(errorText(error, 'Не удалось обновить отметку'))
    }
  },
)

export const deleteGrade = createAsyncThunk(
  'grades/deleteGrade',
  async (id, { rejectWithValue }) => {
    try {
      await deleteGradeRequest(id)
      return id
    } catch (error) {
      return rejectWithValue(errorText(error, 'Не удалось удалить отметку'))
    }
  },
)

const gradesSlice = createSlice({
  name: 'grades',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
    actionError: null,
    deletingId: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchGrades.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchGrades.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload ?? []
        state.error = null
      })
      .addCase(fetchGrades.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || 'Не удалось загрузить отметки'
      })
      .addCase(createGrade.pending, (state) => {
        state.actionError = null
      })
      .addCase(createGrade.fulfilled, (state, action) => {
        state.actionError = null
        state.items.push(action.payload)
      })
      .addCase(createGrade.rejected, (state, action) => {
        state.actionError = action.payload
      })
      .addCase(updateGrade.pending, (state) => {
        state.actionError = null
      })
      .addCase(updateGrade.fulfilled, (state, action) => {
        state.actionError = null
        const index = state.items.findIndex((item) => item.id === action.payload.id)
        if (index >= 0) {
          state.items[index] = action.payload
        }
      })
      .addCase(updateGrade.rejected, (state, action) => {
        state.actionError = action.payload
      })
      .addCase(deleteGrade.pending, (state, action) => {
        state.actionError = null
        state.deletingId = action.meta.arg
      })
      .addCase(deleteGrade.fulfilled, (state, action) => {
        state.actionError = null
        state.deletingId = null
        state.items = state.items.filter((item) => item.id !== action.payload)
      })
      .addCase(deleteGrade.rejected, (state, action) => {
        state.actionError = action.payload
        state.deletingId = null
      })
  },
})

export default gradesSlice.reducer
