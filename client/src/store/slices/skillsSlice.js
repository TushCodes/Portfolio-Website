import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const fetchSkills = createAsyncThunk('skills/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const res = await axios.get(`${API_URL}/skills`);
    return res.data;
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

const defaultSkills = [
  { _id: '1', name: 'React', level: 90, category: 'Frontend', icon: 'react' },
  { _id: '2', name: 'JavaScript', level: 92, category: 'Frontend', icon: 'js' },
  { _id: '3', name: 'TypeScript', level: 80, category: 'Frontend', icon: 'ts' },
  { _id: '4', name: 'Redux', level: 85, category: 'Frontend', icon: 'redux' },
  { _id: '5', name: 'Tailwind CSS', level: 88, category: 'Frontend', icon: 'css' },
  { _id: '6', name: 'Node.js', level: 82, category: 'Backend', icon: 'node' },
  { _id: '7', name: 'Express.js', level: 85, category: 'Backend', icon: 'express' },
  { _id: '8', name: 'MongoDB', level: 78, category: 'Backend', icon: 'mongo' },
  { _id: '9', name: 'Mongoose', level: 80, category: 'Backend', icon: 'mongo' },
  { _id: '10', name: 'Docker', level: 65, category: 'DevOps', icon: 'docker' },
  { _id: '11', name: 'Git', level: 88, category: 'DevOps', icon: 'git' },
  { _id: '12', name: 'REST APIs', level: 90, category: 'Backend', icon: 'api' },
];

const skillsSlice = createSlice({
  name: 'skills',
  initialState: {
    items: defaultSkills,
    loading: false,
    error: null,
    activeCategory: 'All',
  },
  reducers: {
    setActiveCategory: (state, action) => {
      state.activeCategory = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSkills.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchSkills.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.length > 0) state.items = action.payload;
      })
      .addCase(fetchSkills.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setActiveCategory } = skillsSlice.actions;
export default skillsSlice.reducer;
